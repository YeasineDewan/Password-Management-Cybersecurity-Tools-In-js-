import React from "react";
import { Button, Tooltip, Divider } from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

interface NavItem {
  id: string;
  label: string;
  icon: string;
  color?: string;
  isDivider?: boolean;
}

export const Sidebar = ({ activeTab, onTabChange }: SidebarProps) => {
  const navItems: NavItem[] = [
    { id: "dashboard", label: "Dashboard", icon: "lucide:layout-dashboard" },
    
    // Tools section
    { id: "divider-tools", label: "TOOLS", icon: "lucide:tool", isDivider: true },
    { id: "password-generator", label: "Password Generator", icon: "lucide:key" },
    { id: "encryption", label: "Encryption", icon: "lucide:lock" },
    { id: "hashing", label: "Hashing", icon: "lucide:hash" },
    { id: "hash-cracker", label: "Hash Cracker", icon: "lucide:unlock", color: "warning" },
    { id: "notepad", label: "Smart Notepad", icon: "lucide:file-text" },
    { id: "certificate-manager", label: "Certificate Manager", icon: "lucide:certificate" },
    
    // Security section
    { id: "divider-security", label: "SECURITY", icon: "lucide:shield", isDivider: true },
    { id: "security-assessment", label: "Security Assessment", icon: "lucide:shield-check" },
    { id: "password-analyzer", label: "Password Analyzer", icon: "lucide:key-square" },
    { id: "network-scanner", label: "Network Scanner", icon: "lucide:scan" },
    
    // Learning section
    { id: "divider-learning", label: "LEARNING", icon: "lucide:graduation-cap", isDivider: true },
    { id: "encryption-learning", label: "Encryption Learning", icon: "lucide:book-open" },
    { id: "security-training", label: "Security Training", icon: "lucide:graduation-cap" },
    { id: "security-news", label: "Security News", icon: "lucide:newspaper" },
  ];

  return (
    <aside className="w-16 md:w-64 border-r border-divider bg-content1 flex-shrink-0 overflow-y-auto">
      <div className="h-full flex flex-col p-2">
        <div className="flex-1 flex flex-col gap-1 mt-2">
          {navItems.map((item) => (
            item.isDivider ? (
              <div key={item.id} className="px-3 mt-6 mb-2 hidden md:block">
                <div className="flex items-center gap-2">
                  <Icon icon={item.icon} className="text-foreground-500" width={14} height={14} />
                  <span className="text-xs font-semibold text-foreground-500">{item.label}</span>
                </div>
                <Divider className="mt-2" />
              </div>
            ) : (
              <Tooltip
                key={item.id}
                content={item.label}
                placement="right"
                isDisabled={window.innerWidth >= 768}
              >
                <Button
                  variant="flat"
                  color={activeTab === item.id ? "primary" : "default"}
                  onPress={() => onTabChange(item.id)}
                  className={`justify-start h-12 ${
                    activeTab === item.id
                      ? "bg-primary-100 dark:bg-primary-900/20"
                      : ""
                  }`}
                  startContent={
                    <Icon
                      icon={item.icon}
                      className={
                        item.color && activeTab !== item.id
                          ? `text-${item.color}-500`
                          : ""
                      }
                    />
                  }
                >
                  <span className="hidden md:block">{item.label}</span>
                  {activeTab === item.id && (
                    <motion.div
                      className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full"
                      layoutId="activeTab"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </Button>
              </Tooltip>
            )
          ))}
        </div>

        <div className="mt-auto">
          <Tooltip
            content="Advanced Settings"
            placement="right"
            isDisabled={window.innerWidth >= 768}
          >
            <Button
              variant="flat"
              className="justify-start h-12 w-full"
              startContent={<Icon icon="lucide:settings" />}
              onPress={() => onTabChange("advanced-settings")}
              color={activeTab === "advanced-settings" ? "primary" : "default"}
            >
              <span className="hidden md:block">Advanced Settings</span>
              {activeTab === "advanced-settings" && (
                <motion.div
                  className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full"
                  layoutId="activeTab"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </Button>
          </Tooltip>
        </div>
      </div>
    </aside>
  );
};