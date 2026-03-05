import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import CharacterCount from '@tiptap/extension-character-count';
import { useCallback, useEffect, useRef, useState } from 'react';
import { EditorToolbar } from './EditorToolbar';
import { countWords, htmlToText } from '../../utils/text.utils';
import { estimateReadTime } from '../../utils/text.utils';

interface PostEditorProps {
  initialTitle?: string;
  initialContent?: string;
  onSave: (data: {
    title: string;
    content: string;
    contentText: string;
    wordCount: number;
  }) => Promise<void>;
  isSaving?: boolean;
  autoSaveDelay?: number;
}

export const PostEditor = ({
  initialTitle = '',
  initialContent = '',
  onSave,
  isSaving = false,
  autoSaveDelay = 1500,
}: PostEditorProps) => {
  const [title, setTitle] = useState(initialTitle);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>(
    'idle',
  );
  const autoSaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasChanges = useRef(false);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: 'Start writing your thoughts...',
      }),
      CharacterCount,
    ],
    content: initialContent,
    editorProps: {
      attributes: {
        class:
          'prose prose-invert prose-sm max-w-none focus:outline-none min-h-[300px] px-6 py-4',
      },
    },
    onUpdate: () => {
      hasChanges.current = true;
      scheduleAutoSave();
    },
  });

  const handleSave = useCallback(async () => {
    if (!editor || !title.trim()) return;
    setSaveStatus('saving');
    const content = editor.getHTML();
    const contentText = htmlToText(content);
    const wordCount = countWords(contentText);
    await onSave({ title: title.trim(), content, contentText, wordCount });
    setSaveStatus('saved');
    hasChanges.current = false;
    setTimeout(() => setSaveStatus('idle'), 2000);
  }, [editor, title, onSave]);

  const scheduleAutoSave = useCallback(() => {
    if (autoSaveTimer.current) clearTimeout(autoSaveTimer.current);
    autoSaveTimer.current = setTimeout(() => {
      if (hasChanges.current) handleSave();
    }, autoSaveDelay);
  }, [handleSave, autoSaveDelay]);

  // Auto-save on title change
  useEffect(() => {
    if (title !== initialTitle) {
      hasChanges.current = true;
      scheduleAutoSave();
    }
  }, [title, initialTitle, scheduleAutoSave]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (autoSaveTimer.current) clearTimeout(autoSaveTimer.current);
    };
  }, []);

  const wordCount = editor
    ? countWords(htmlToText(editor.getHTML()))
    : 0;

  const statusLabel = isSaving || saveStatus === 'saving'
    ? 'Saving...'
    : saveStatus === 'saved'
    ? 'Saved'
    : null;

  return (
    <div className="flex flex-col h-full bg-bg-card rounded-2xl border border-border-subtle overflow-hidden shadow-card animate-scale-in">
      {/* Title */}
      <div className="px-6 pt-6 pb-2">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Untitled"
          className="w-full bg-transparent text-3xl font-bold text-text-primary placeholder-text-muted border-none outline-none resize-none"
        />
      </div>

      {/* Toolbar */}
      {editor && <EditorToolbar editor={editor} />}

      {/* Editor area */}
      <div className="flex-1 overflow-y-auto">
        <EditorContent editor={editor} className="h-full" />
      </div>

      {/* Footer: word count + save status */}
      <div className="flex items-center justify-between px-6 py-3 border-t border-border-subtle">
        <div className="flex items-center gap-4 text-xs text-text-muted">
          <span>{wordCount} words</span>
          <span>{estimateReadTime(wordCount)}</span>
        </div>
        <div className="flex items-center gap-3">
          {statusLabel && (
            <span className="text-xs text-text-muted animate-fade-in">
              {statusLabel === 'Saving...' ? (
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse-soft" />
                  Saving...
                </span>
              ) : (
                <span className="flex items-center gap-1.5 text-green-400">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Saved
                </span>
              )}
            </span>
          )}
          <button
            onClick={handleSave}
            disabled={isSaving || !title.trim()}
            className="px-4 py-1.5 text-sm font-medium bg-accent-500 hover:bg-accent-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-colors cursor-pointer"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};
