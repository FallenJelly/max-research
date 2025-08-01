import { createReactBlockSpec } from "@blocknote/react";

export const ToggleBlock = createReactBlockSpec({
  type: "toggle",
  content: "inline", // ใช้ inline เพราะยังไม่รองรับ nested
  propSchema: {
    collapsed: {
      default: true,
    },
  },
  render: ({ block, editor }) => {
    return (
      <div
        className="cursor-pointer py-1 px-2 rounded hover:bg-accent/50"
        onClick={() =>
          editor.updateBlock(block, {
            props: {
              collapsed: !block.props.collapsed,
            },
          })
        }
      >
        <span className="mr-2">{block.props.collapsed ? "▶" : "▼"}</span>
        {editor.renderInlineContent(block.content)}
      </div>
    );
  },
});
