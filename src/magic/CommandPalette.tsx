import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { useNavigate } from 'react-router';
import { CornerDownLeft, Search } from 'lucide-react';
import { toggleTheme, useTheme } from '../app/theme';
import { buildCommands, CONTACT_EMAIL, filterCommands } from './commands';
import type { Command } from './commands';

interface Props {
  open: boolean;
  onClose: () => void;
}

// Press ⌘K (Ctrl+K on Windows and Linux) or "/" anywhere to jump to a page,
// project, job or skill, or to copy the email, download the CV or switch theme.
// It uses the browser's own <dialog>, which keeps focus inside and closes on Esc.
const CommandPalette = ({ open, onClose }: Props) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const navigate = useNavigate();
  const theme = useTheme();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [notice, setNotice] = useState('');
  const listId = useId();

  const commands = useMemo(() => buildCommands(theme), [theme]);
  const results = useMemo(() => filterCommands(commands, query), [commands, query]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Keep the highlighted result in view while moving with the arrow keys.
  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [open, active, results]);

  const close = () => {
    setQuery('');
    setActive(0);
    setNotice('');
    onClose();
  };

  const run = async (command: Command) => {
    switch (command.kind) {
      case 'navigate':
        navigate(command.to, { viewTransition: true });
        close();
        break;
      case 'open':
        if (command.download) {
          const link = document.createElement('a');
          link.href = command.href;
          link.download = '';
          link.click();
        } else {
          window.open(command.href, '_blank', 'noopener,noreferrer');
        }
        close();
        break;
      case 'copy-email':
        try {
          await navigator.clipboard.writeText(CONTACT_EMAIL);
          setNotice(`Copied ${CONTACT_EMAIL}`);
        } catch {
          setNotice(`Couldn't copy. The address is ${CONTACT_EMAIL}`);
        }
        break;
      case 'toggle-theme':
        toggleTheme();
        break;
    }
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive(i => (results.length ? (i + 1) % results.length : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive(i => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (event.key === 'Enter' && results[active]) {
      event.preventDefault();
      run(results[active]);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="command-palette"
      aria-label="Command palette"
      onClose={close}
      onClick={event => {
        if (event.target === dialogRef.current) close(); // a click on the backdrop
      }}
    >
      <div className="palette-search">
        <Search size={18} aria-hidden="true" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={results[active] ? `${listId}-${active}` : undefined}
          aria-autocomplete="list"
          placeholder="Search pages, projects, skills, or type a command"
          value={query}
          onChange={e => {
            setQuery(e.target.value);
            setActive(0);
            setNotice('');
          }}
          onKeyDown={onKeyDown}
        />
        <kbd>Esc</kbd>
      </div>

      <ul ref={listRef} id={listId} role="listbox" className="palette-results" aria-label="Results">
        {results.length === 0 && <li className="palette-empty">Nothing found for “{query}”.</li>}
        {results.map((command, index) => {
          const showGroup = index === 0 || results[index - 1].group !== command.group;
          const Icon = command.icon;
          return (
            <li key={command.id} role="presentation">
              {showGroup && <div className="palette-group" aria-hidden="true">{command.group}</div>}
              <div
                id={`${listId}-${index}`}
                role="option"
                aria-selected={index === active}
                className={`palette-item ${index === active ? 'is-active' : ''}`}
                onMouseMove={() => setActive(index)}
                onClick={() => run(command)}
              >
                <Icon size={18} aria-hidden="true" />
                <span className="palette-item-text">
                  <span className="palette-item-title">{command.title}</span>
                  {command.hint && <span className="palette-item-hint">{command.hint}</span>}
                </span>
                {index === active && <CornerDownLeft size={16} className="palette-enter" aria-hidden="true" />}
              </div>
            </li>
          );
        })}
      </ul>

      <div className="palette-footer" aria-live="polite">
        {notice || (
          <>
            <span><kbd>↑</kbd><kbd>↓</kbd> to move</span>
            <span><kbd>↵</kbd> to choose</span>
          </>
        )}
      </div>
    </dialog>
  );
};

export default CommandPalette;
