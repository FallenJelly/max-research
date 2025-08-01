import { DragHandleMenuProps } from "@blocknote/react";
import { BlockNoteEditor } from "@blocknote/core";
import { icons as LucideIconMap } from "lucide-react";

export interface MenuItemConfig {
  label: string;
  iconName?: keyof typeof LucideIconMap;
  onClick: (editor: BlockNoteEditor, props: DragHandleMenuProps) => void;
}

export const actionBtn: MenuItemConfig[] = [
  {
    label: "Text",
    iconName: "Type",
    onClick: (editor, props) =>
      editor.updateBlock(props.block, { type: "paragraph" }),
  },
  {
    label: "Heading 1",
    iconName: "Heading1",
    onClick: (editor, props) =>
      editor.updateBlock(props.block, {
        type: "heading",
        props: {
          level: 1,
        },
      }),
  },
  {
    label: "Heading 2",
    iconName: "Heading2",
    onClick: (editor, props) =>
      editor.updateBlock(props.block, {
        type: "heading",
        props: {
          level: 2,
        },
      }),
  },
  {
    label: "Heading 3",
    iconName: "Heading3",
    onClick: (editor, props) =>
      editor.updateBlock(props.block, {
        type: "heading",
        props: {
          level: 3,
        },
      }),
  },
  {
    label: "Bulleted list",
    iconName: "List",
    onClick: (editor, props) =>
      editor.updateBlock(props.block, { type: "bulletListItem" }),
  },
  {
    label: "Numbered list",
    iconName: "ListOrdered",
    onClick: (editor, props) =>
      editor.updateBlock(props.block, { type: "numberedListItem" }),
  },
  {
    label: "To-do list",
    iconName: "ListTodo",
    onClick: (editor, props) =>
      editor.updateBlock(props.block, { type: "checkListItem" }),
  },
  {
    label: "Code",
    iconName: "CodeXml",
    onClick: (editor, props) =>
      editor.updateBlock(props.block, { type: "codeBlock" }),
  },
  {
    label: "Quote",
    iconName: "TextQuote",
    onClick: (editor, props) =>
      editor.updateBlock(props.block, { type: "quote" }),
  },
];
