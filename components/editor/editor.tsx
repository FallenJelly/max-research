// import "@blocknote/core/fonts/inter.css";
// import { BlockNoteView } from "@blocknote/mantine";
// import "@blocknote/mantine/style.css";
// import { useCreateBlockNote } from "@blocknote/react";
// import { useTheme } from "next-themes";

// export default function Editor() {
//   const editor = useCreateBlockNote();
//   const { theme } = useTheme();
//   return <BlockNoteView editor={editor} theme={theme as "light" | "dark"} />;
// }

import "@blocknote/core/fonts/inter.css";
import "@blocknote/mantine/style.css";
import { BlockNoteView } from "@blocknote/mantine";
import {
  BlockColorsItem,
  DragHandleMenu,
  DragHandleMenuProps,
  RemoveBlockItem,
  SideMenu,
  SideMenuController,
  useCreateBlockNote,
} from "@blocknote/react";

import { ActionBlockTypeItem } from "./drag-menu/action-block-type-item";
import { useTheme } from "next-themes";
import { Palette, Trash } from "lucide-react";

const CustomDragHandleMenu = (props: DragHandleMenuProps) => (
  <DragHandleMenu {...props}>
    <RemoveBlockItem {...props}>
      <span className="flex items-center gap-4">
        <Trash className="w-4 h-4" />
        Delete
      </span>
    </RemoveBlockItem>
    <BlockColorsItem {...props}>
      <span className="flex items-center gap-4">
        <Palette className="w-4 h-4" />
        Colors
      </span>
    </BlockColorsItem>
    <ActionBlockTypeItem {...props} />
  </DragHandleMenu>
);
export default function Editor() {
  const editor = useCreateBlockNote({
    initialContent: [
      {
        type: "paragraph",
        content: "Welcome to this Notion-like drag menu!",
      },
      {
        type: "bulletListItem",
        content: "Try dragging this or clicking the menu",
      },
    ],
  });

  const { theme } = useTheme();

  return (
    <BlockNoteView
      editor={editor}
      sideMenu={false}
      theme={theme as "light" | "dark"}
    >
      <SideMenuController
        sideMenu={(props) => (
          <SideMenu {...props} dragHandleMenu={CustomDragHandleMenu} />
        )}
      />
    </BlockNoteView>
  );
}
