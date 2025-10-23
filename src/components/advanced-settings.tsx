import React from "react";
import {
  Card,
  CardBody,
  CardHeader,
  Button,
  Switch,
  Input,
  Select,
  SelectItem,
  Slider,
  Divider,
  Tabs,
  Tab,
  Chip
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

export const AdvancedSettings = () => {
  const [activeTab, setActiveTab] = React.useState("security");
  const [autoSave, setAutoSave] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(false);
  const [notifications, setNotifications] = React.useState(true);
  const [autoLock, setAutoLock] = React.useState(30);
  const [backupFrequency, setBackupFrequency] = React.useState("weekly");

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Advanced Settings</h1>
          <p className="text-foreground-500 mt-1">
            Configure advanced security options, performance settings, and application preferences
          </p>
        </div>
        <Button
          color="primary"
          variant="flat"
          startContent={<Icon icon="lucide:save" />}
        >
          Save Changes
        </Button>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
      >
        <Card>
          <CardBody className="p-0">
            <Tabs
              aria-label="Advanced settings categories"
              selectedKey={activeTab}
              onSelectionChange={(key) => setActiveTab(key as string)}
              color="primary"
              variant="underlined"
              classNames={{
                tabList: "p-0 px-6 pt-6",
                cursor: "w-full",
                tab: "h-12",
                panel: "p-6 pt-2"
              }}
            >
              <Tab
                key="security"
                title={
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:shield" />
                    <span>Security</span>
                  </div>
                }
              >
                <motion.div variants={item} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <h3 className="text-lg font-semibold">Password Policies</h3>
                      </CardHeader>
                      <CardBody className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Minimum Password Length</p>
                            <p className="text-sm text-foreground-500">Set minimum characters for generated passwords</p>
                          </div>
                          <Input
                            type="number"
                            defaultValue="12"
                            className="w-20"
                            size="sm"
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Require Special Characters</p>
                            <p className="text-sm text-foreground-500">Force inclusion of symbols in passwords</p>
                          </div>
                          <Switch defaultSelected />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Password History</p>
                            <p className="text-sm text-foreground-500">Prevent reuse of recent passwords</p>
                          </div>
                          <Switch defaultSelected />
                        </div>
                      </CardBody>
                    </Card>

                    <Card>
                      <CardHeader>
                        <h3 className="text-lg font-semibold">Session Management</h3>
                      </CardHeader>
                      <CardBody className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <p className="font-medium">Auto-lock Timeout</p>
                            <span className="text-sm text-foreground-500">{autoLock} minutes</span>
                          </div>
                          <Slider
                            value={autoLock}
                            onChange={(value) => setAutoLock(value as number)}
                            maxValue={120}
                            minValue={5}
                            step={5}
                            className="max-w-md"
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Biometric Authentication</p>
                            <p className="text-sm text-foreground-500">Use fingerprint/face unlock</p>
                          </div>
                          <Switch />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Two-Factor Authentication</p>
                            <p className="text-sm text-foreground-500">Require 2FA for sensitive operations</p>
                          </div>
                          <Switch defaultSelected />
                        </div>
                      </CardBody>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <h3 className="text-lg font-semibold">Encryption Settings</h3>
                    </CardHeader>
                    <CardBody className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Select
                          label="Default Encryption Algorithm"
                          defaultSelectedKeys={["aes-256"]}
                        >
                          <SelectItem key="aes-128">AES-128</SelectItem>
                          <SelectItem key="aes-256">AES-256</SelectItem>
                          <SelectItem key="chacha20">ChaCha20</SelectItem>
                        </Select>

                        <Select
                          label="Key Derivation Function"
                          defaultSelectedKeys={["pbkdf2"]}
                        >
                          <SelectItem key="pbkdf2">PBKDF2</SelectItem>
                          <SelectItem key="argon2">Argon2</SelectItem>
                          <SelectItem key="scrypt">Scrypt</SelectItem>
                        </Select>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Hardware Security Module</p>
                          <p className="text-sm text-foreground-500">Use HSM for key storage</p>
                        </div>
                        <Chip color="warning" variant="flat">Not Available</Chip>
                      </div>
                    </CardBody>
                  </Card>
                </motion.div>
              </Tab>

              <Tab
                key="performance"
                title={
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:zap" />
                    <span>Performance</span>
                  </div>
                }
              >
                <motion.div variants={item} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <h3 className="text-lg font-semibold">Application Performance</h3>
                      </CardHeader>
                      <CardBody className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Auto-save Changes</p>
                            <p className="text-sm text-foreground-500">Automatically save form data</p>
                          </div>
                          <Switch
                            isSelected={autoSave}
                            onValueChange={setAutoSave}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Background Sync</p>
                            <p className="text-sm text-foreground-500">Sync data in background</p>
                          </div>
                          <Switch defaultSelected />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Memory Optimization</p>
                            <p className="text-sm text-foreground-500">Reduce memory usage</p>
                          </div>
                          <Switch defaultSelected />
                        </div>
                      </CardBody>
                    </Card>

                    <Card>
                      <CardHeader>
                        <h3 className="text-lg font-semibold">Network Settings</h3>
                      </CardHeader>
                      <CardBody className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Offline Mode</p>
                            <p className="text-sm text-foreground-500">Work without internet connection</p>
                          </div>
                          <Switch />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Bandwidth Optimization</p>
                            <p className="text-sm text-foreground-500">Compress data for slower connections</p>
                          </div>
                          <Switch defaultSelected />
                        </div>

                        <Select
                          label="Connection Timeout"
                          defaultSelectedKeys={["30"]}
                        >
                          <SelectItem key="10">10 seconds</SelectItem>
                          <SelectItem key="30">30 seconds</SelectItem>
                          <SelectItem key="60">1 minute</SelectItem>
                          <SelectItem key="300">5 minutes</SelectItem>
                        </Select>
                      </CardBody>
                    </Card>
                  </div>
                </motion.div>
              </Tab>

              <Tab
                key="interface"
                title={
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:monitor" />
                    <span>Interface</span>
                  </div>
                }
              >
                <motion.div variants={item} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <h3 className="text-lg font-semibold">Appearance</h3>
                      </CardHeader>
                      <CardBody className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Dark Mode</p>
                            <p className="text-sm text-foreground-500">Use dark theme</p>
                          </div>
                          <Switch
                            isSelected={darkMode}
                            onValueChange={setDarkMode}
                          />
                        </div>

                        <Select
                          label="Theme Color"
                          defaultSelectedKeys={["blue"]}
                        >
                          <SelectItem key="blue">Blue</SelectItem>
                          <SelectItem key="green">Green</SelectItem>
                          <SelectItem key="purple">Purple</SelectItem>
                          <SelectItem key="red">Red</SelectItem>
                        </Select>

                        <Select
                          label="Font Size"
                          defaultSelectedKeys={["medium"]}
                        >
                          <SelectItem key="small">Small</SelectItem>
                          <SelectItem key="medium">Medium</SelectItem>
                          <SelectItem key="large">Large</SelectItem>
                        </Select>
                      </CardBody>
                    </Card>

                    <Card>
                      <CardHeader>
                        <h3 className="text-lg font-semibold">Notifications</h3>
                      </CardHeader>
                      <CardBody className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Enable Notifications</p>
                            <p className="text-sm text-foreground-500">Show system notifications</p>
                          </div>
                          <Switch
                            isSelected={notifications}
                            onValueChange={setNotifications}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Sound Effects</p>
                            <p className="text-sm text-foreground-500">Play sounds for actions</p>
                          </div>
                          <Switch defaultSelected />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Desktop Notifications</p>
                            <p className="text-sm text-foreground-500">Show notifications on desktop</p>
                          </div>
                          <Switch />
                        </div>
                      </CardBody>
                    </Card>
                  </div>
                </motion.div>
              </Tab>

              <Tab
                key="backup"
                title={
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:database" />
                    <span>Backup & Export</span>
                  </div>
                }
              >
                <motion.div variants={item} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <h3 className="text-lg font-semibold">Automatic Backup</h3>
                      </CardHeader>
                      <CardBody className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Enable Auto Backup</p>
                            <p className="text-sm text-foreground-500">Automatically backup your data</p>
                          </div>
                          <Switch defaultSelected />
                        </div>

                        <Select
                          label="Backup Frequency"
                          selectedKeys={[backupFrequency]}
                          onSelectionChange={(keys) => setBackupFrequency(Array.from(keys)[0] as string)}
                        >
                          <SelectItem key="daily">Daily</SelectItem>
                          <SelectItem key="weekly">Weekly</SelectItem>
                          <SelectItem key="monthly">Monthly</SelectItem>
                        </Select>

                        <Input
                          label="Backup Location"
                          placeholder="/path/to/backup/folder"
                          defaultValue="~/Documents/PasswordManager/Backup"
                        />
                      </CardBody>
                    </Card>

                    <Card>
                      <CardHeader>
                        <h3 className="text-lg font-semibold">Export Options</h3>
                      </CardHeader>
                      <CardBody className="space-y-4">
                        <div className="space-y-3">
                          <Button
                            color="primary"
                            variant="flat"
                            fullWidth
                            startContent={<Icon icon="lucide:download" />}
                          >
                            Export All Passwords (JSON)
                          </Button>

                          <Button
                            color="primary"
                            variant="flat"
                            fullWidth
                            startContent={<Icon icon="lucide:download" />}
                          >
                            Export All Passwords (CSV)
                          </Button>

                          <Button
                            color="primary"
                            variant="flat"
                            fullWidth
                            startContent={<Icon icon="lucide:download" />}
                          >
                            Export Settings
                          </Button>
                        </div>

                        <Divider />

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Include Sensitive Data</p>
                            <p className="text-sm text-foreground-500">Export passwords in plain text</p>
                          </div>
                          <Switch />
                        </div>
                      </CardBody>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <h3 className="text-lg font-semibold">Data Management</h3>
                    </CardHeader>
                    <CardBody>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Button
                          color="warning"
                          variant="flat"
                          startContent={<Icon icon="lucide:trash-2" />}
                        >
                          Clear Cache
                        </Button>

                        <Button
                          color="danger"
                          variant="flat"
                          startContent={<Icon icon="lucide:trash-2" />}
                        >
                          Reset Settings
                        </Button>

                        <Button
                          color="danger"
                          variant="flat"
                          startContent={<Icon icon="lucide:trash-2" />}
                        >
                          Delete All Data
                        </Button>
                      </div>
                    </CardBody>
                  </Card>
                </motion.div>
              </Tab>
            </Tabs>
          </CardBody>
        </Card>
      </motion.div>
    </div>
  );
};
