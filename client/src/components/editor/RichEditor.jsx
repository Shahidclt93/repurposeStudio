import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import CharacterCount from '@tiptap/extension-character-count';
import { useEffect } from 'react';
import {
  Bold, Italic, Underline as UnderlineIcon, Strikethrough,
  List, ListOrdered, Quote, Link2, Heading1, Heading2, Undo2, Redo2,
} from 'lucide-react';
import { clsx } from 'clsx';

const ToolButton = ({ active, onClick, children, title }) => (
  <button
    type="button"
    title={title}
    onClick={onClick}
    className={clsx(
      'w-8 h-8 flex items-center justify-center rounded-sm transition-colors',
      active ? 'bg-ink text-paper' : 'text-ink-soft hover:bg-paper-dark'
    )}
  >
    {children}
  </button>
);

export function RichEditor({ content, onChange, placeholder }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Link.configure({ openOnClick: false, HTMLAttributes: { class: 'text-accent' } }),
      Placeholder.configure({ placeholder: placeholder || 'Begin writing, or paste a transcript…' }),
      CharacterCount.configure({ limit: 50000 }),
    ],
    content,
    editorProps: { attributes: { class: 'tiptap' } },
    onUpdate: ({ editor }) => onChange?.(editor.getHTML()),
  });

  useEffect(() => {
    if (editor && content !== undefined && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

  if (!editor) return null;

  const { storage } = editor;
  const count = storage.characterCount.characters();

  return (
    <div className="card overflow-hidden">
      <div className="hairline-b px-4 py-2.5 flex items-center gap-1 flex-wrap">
        <ToolButton title="Heading 1" active={editor.isActive('heading', { level: 1 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}>
          <Heading1 className="w-4 h-4" />
        </ToolButton>
        <ToolButton title="Heading 2" active={editor.isActive('heading', { level: 2 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>
          <Heading2 className="w-4 h-4" />
        </ToolButton>
        <span className="w-px h-5 bg-rule mx-1" />
        <ToolButton title="Bold" active={editor.isActive('bold')}
          onClick={() => editor.chain().focus().toggleBold().run()}>
          <Bold className="w-4 h-4" />
        </ToolButton>
        <ToolButton title="Italic" active={editor.isActive('italic')}
          onClick={() => editor.chain().focus().toggleItalic().run()}>
          <Italic className="w-4 h-4" />
        </ToolButton>
        <ToolButton title="Underline" active={editor.isActive('underline')}
          onClick={() => editor.chain().focus().toggleUnderline().run()}>
          <UnderlineIcon className="w-4 h-4" />
        </ToolButton>
        <ToolButton title="Strike" active={editor.isActive('strike')}
          onClick={() => editor.chain().focus().toggleStrike().run()}>
          <Strikethrough className="w-4 h-4" />
        </ToolButton>
        <span className="w-px h-5 bg-rule mx-1" />
        <ToolButton title="Bullet list" active={editor.isActive('bulletList')}
          onClick={() => editor.chain().focus().toggleBulletList().run()}>
          <List className="w-4 h-4" />
        </ToolButton>
        <ToolButton title="Ordered list" active={editor.isActive('orderedList')}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}>
          <ListOrdered className="w-4 h-4" />
        </ToolButton>
        <ToolButton title="Quote" active={editor.isActive('blockquote')}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}>
          <Quote className="w-4 h-4" />
        </ToolButton>
        <ToolButton title="Link" active={editor.isActive('link')}
          onClick={() => {
            const url = window.prompt('URL');
            if (url) editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
          }}>
          <Link2 className="w-4 h-4" />
        </ToolButton>
        <span className="w-px h-5 bg-rule mx-1" />
        <ToolButton title="Undo" onClick={() => editor.chain().focus().undo().run()}>
          <Undo2 className="w-4 h-4" />
        </ToolButton>
        <ToolButton title="Redo" onClick={() => editor.chain().focus().redo().run()}>
          <Redo2 className="w-4 h-4" />
        </ToolButton>

        <div className="ml-auto text-xs text-ink-muted tabular-nums">
          {count.toLocaleString()} chars
        </div>
      </div>

      <div className="p-8">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}