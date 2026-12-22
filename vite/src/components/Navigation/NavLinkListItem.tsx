import {Icon, IconifyIcon} from "@iconify/react";
import {NavLinkItem, NavLinkOptBaseProps, NavLinkOptProps} from "../../elements/NavLinkItem.tsx";
import {ReactNode} from "react";


interface NavLinkListItemProps extends NavLinkOptBaseProps {
  icon?: IconifyIcon | string;
  customIcon?: ReactNode;
  iconSize?: number;
  liClassName?: string;
}

export function NavLinkListItem({liClassName, customIcon, ...linkItemProps}: NavLinkOptProps<NavLinkListItemProps>) {
  return <li className={liClassName}>
    <NavLinkItem {...linkItemProps}>
      {!!linkItemProps.icon && <Icon icon={linkItemProps.icon} width={linkItemProps.iconSize ?? "50"} height={linkItemProps.iconSize ?? "50"}/>}
      {customIcon}
      <span className={"nav-link-item-title"}>{linkItemProps.children}</span>
    </NavLinkItem>
  </li>;
}
