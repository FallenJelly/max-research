import {
  DragHandleMenuProps,
  useBlockNoteEditor,
  useComponentsContext,
} from "@blocknote/react";
import { actionBtn } from "./action-btn";
import { icons as LucideIconMap } from "lucide-react";

export function ActionBlockTypeItem(props: DragHandleMenuProps) {
  const editor = useBlockNoteEditor();

  const Components = useComponentsContext()!;

  return (
    <>
      {actionBtn.map((item, index) => {
        const IconComponent = item.iconName
          ? LucideIconMap[item.iconName]
          : undefined;

        return (
          <Components.Generic.Menu.Item
            key={index}
            onClick={() => item.onClick(editor, props)}
          >
            <span className="flex items-center gap-4">
              {IconComponent && <IconComponent className="w-4 h-4" />}
              {item.label}
            </span>
          </Components.Generic.Menu.Item>
        );
      })}
    </>
  );
}
