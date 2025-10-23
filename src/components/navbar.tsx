import React from "react";
import { 
  Navbar as HeroUINavbar, 
  NavbarBrand, 
  NavbarContent, 
  Button, 
  Dropdown, 
  DropdownTrigger, 
  DropdownMenu, 
  DropdownItem,
  Avatar
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { ThemeSwitcher } from "./theme-switcher";

export const Navbar = () => {
  return (
    <HeroUINavbar 
      maxWidth="full" 
      isBordered 
      className="border-divider"
    >
      <NavbarBrand>
        <div className="flex items-center gap-2">
          <Icon 
            icon="lucide:shield" 
            className="text-primary" 
            width={28} 
            height={28} 
          />
          <p className="font-bold text-lg text-foreground">
            Cybersecurity Toolkit
          </p>
        </div>
      </NavbarBrand>

      <NavbarContent justify="end">
        <ThemeSwitcher />
        
        <Dropdown placement="bottom-end">
          <DropdownTrigger>
            <Button 
              variant="light" 
              isIconOnly
              className="rounded-full"
            >
              <Avatar
                name="User"
                size="sm"
                src="https://img.heroui.chat/image/avatar?w=200&h=200&u=1"
                className="transition-transform"
              />
            </Button>
          </DropdownTrigger>
          <DropdownMenu aria-label="User menu">
            <DropdownItem
              key="profile"
              startContent={<Icon icon="lucide:user" />}
            >
              Profile
            </DropdownItem>
            <DropdownItem
              key="settings"
              startContent={<Icon icon="lucide:settings" />}
            >
              Settings
            </DropdownItem>
            <DropdownItem
              key="help"
              startContent={<Icon icon="lucide:help-circle" />}
            >
              Help & Documentation
            </DropdownItem>
            <DropdownItem
              key="logout"
              color="danger"
              startContent={<Icon icon="lucide:log-out" />}
            >
              Log Out
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </NavbarContent>
    </HeroUINavbar>
  );
};