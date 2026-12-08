"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ActionIcon,
  AppShell,
  Avatar,
  Badge,
  Box,
  Burger,
  Divider,
  Group,
  Indicator,
  Menu,
  NavLink,
  Popover,
  ScrollArea,
  Stack,
  Text,
  TextInput,
  ThemeIcon,
  UnstyledButton,
  useComputedColorScheme,
  useMantineColorScheme,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  IconBell,
  IconLogout,
  IconMoon,
  IconSearch,
  IconSettings,
  IconSun,
  IconSwitchHorizontal,
  IconUser,
} from "@tabler/icons-react";
import { notifications as notificationList } from "@/lib/mock";
import { Logo } from "./Logo";

export interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ size?: number | string; stroke?: number }>;
  badge?: number | string;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

interface ShellProps {
  sections: NavSection[];
  mode: "client" | "staff";
  user: { name: string; subtitle: string; initials: string };
  children: React.ReactNode;
}

export function Shell({ sections, mode, user, children }: ShellProps) {
  const [opened, { toggle, close }] = useDisclosure();
  const pathname = usePathname();
  const router = useRouter();
  const { setColorScheme } = useMantineColorScheme();
  const computed = useComputedColorScheme("light", { getInitialValueInEffect: true });
  const unread = notificationList.filter((n) => n.unread).length;

  const isActive = (href: string) =>
    href === "/staff" ? pathname === "/staff" : pathname === href || pathname.startsWith(href + "/");

  return (
    <AppShell
      header={{ height: 64 }}
      navbar={{ width: 264, breakpoint: "sm", collapsed: { mobile: !opened } }}
      padding={{ base: "md", md: "xl" }}
      styles={{
        main: { background: "light-dark(var(--mantine-color-gray-0), var(--mantine-color-dark-8))" },
      }}
    >
      <AppShell.Header px="md">
        <Group h="100%" justify="space-between" wrap="nowrap">
          <Group gap="sm" wrap="nowrap">
            <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
            <Logo />
            {mode === "staff" && (
              <Badge color="grape" variant="filled" visibleFrom="xs">
                Staff
              </Badge>
            )}
          </Group>

          <TextInput
            visibleFrom="md"
            w={380}
            placeholder={mode === "staff" ? "Search clients, jobs, tasks…" : "Search jobs, applications, documents…"}
            leftSection={<IconSearch size={16} />}
            radius="xl"
            variant="filled"
          />

          <Group gap={6} wrap="nowrap">
            <ActionIcon
              variant="subtle"
              color="gray"
              size="lg"
              onClick={() => setColorScheme(computed === "dark" ? "light" : "dark")}
              aria-label="Toggle color scheme"
            >
              <Box component="span" lightHidden h={20}><IconSun size={20} /></Box>
              <Box component="span" darkHidden h={20}><IconMoon size={20} /></Box>
            </ActionIcon>

            <Popover width={340} position="bottom-end" shadow="lg" withArrow>
              <Popover.Target>
                <Indicator label={unread} size={16} disabled={!unread} offset={6} color="red">
                  <ActionIcon variant="subtle" color="gray" size="lg" aria-label="Notifications">
                    <IconBell size={20} />
                  </ActionIcon>
                </Indicator>
              </Popover.Target>
              <Popover.Dropdown p={0}>
                <Group justify="space-between" px="md" py="sm">
                  <Text fw={600}>Notifications</Text>
                  <Text size="xs" c="dimmed">
                    {unread} unread
                  </Text>
                </Group>
                <Divider />
                <Stack gap={0}>
                  {notificationList.map((n) => (
                    <UnstyledButton
                      key={n.id}
                      component={Link}
                      href={n.href}
                      px="md"
                      py="sm"
                      style={{ borderBottom: "1px solid var(--mantine-color-default-border)" }}
                    >
                      <Group align="flex-start" wrap="nowrap" gap="sm">
                        <Box
                          mt={6}
                          w={8}
                          h={8}
                          style={{
                            borderRadius: 8,
                            flexShrink: 0,
                            background: n.unread ? "var(--mantine-color-brand-6)" : "transparent",
                          }}
                        />
                        <Box style={{ flex: 1 }}>
                          <Text size="sm" fw={500}>
                            {n.title}
                          </Text>
                          <Text size="xs" c="dimmed">
                            {n.body}
                          </Text>
                        </Box>
                        <Text size="xs" c="dimmed">
                          {n.when}
                        </Text>
                      </Group>
                    </UnstyledButton>
                  ))}
                </Stack>
              </Popover.Dropdown>
            </Popover>

            <Menu position="bottom-end" width={220} shadow="lg">
              <Menu.Target>
                <UnstyledButton aria-label="Account menu">
                  <Group gap="xs" wrap="nowrap">
                    <Avatar color={mode === "staff" ? "grape" : "brand"} radius="xl">
                      {user.initials}
                    </Avatar>
                    <Box visibleFrom="lg">
                      <Text size="sm" fw={600} lh={1.2}>
                        {user.name}
                      </Text>
                      <Text size="xs" c="dimmed" lh={1.2}>
                        {user.subtitle}
                      </Text>
                    </Box>
                  </Group>
                </UnstyledButton>
              </Menu.Target>
              <Menu.Dropdown>
                {mode === "client" ? (
                  <>
                    <Menu.Item leftSection={<IconUser size={16} />} component={Link} href="/settings">
                      Profile
                    </Menu.Item>
                    <Menu.Item leftSection={<IconSettings size={16} />} component={Link} href="/settings">
                      Settings & privacy
                    </Menu.Item>
                  </>
                ) : null}
                <Menu.Divider />
                <Menu.Label>Demo</Menu.Label>
                <Menu.Item
                  leftSection={<IconSwitchHorizontal size={16} />}
                  onClick={() => router.push(mode === "client" ? "/staff" : "/dashboard")}
                >
                  {mode === "client" ? "Open staff console" : "Open client portal"}
                </Menu.Item>
                <Menu.Divider />
                <Menu.Item leftSection={<IconLogout size={16} />} color="red" component={Link} href="/login">
                  Sign out
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar>
        <AppShell.Section grow component={ScrollArea} p="sm">
          {sections.map((section) => (
            <Box key={section.title} mb="md">
              <Text size="xs" fw={700} c="dimmed" tt="uppercase" px="sm" mb={6} style={{ letterSpacing: 0.6 }}>
                {section.title}
              </Text>
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.href}
                    component={Link}
                    href={item.href}
                    label={item.label}
                    active={isActive(item.href)}
                    onClick={close}
                    variant="light"
                    style={{ borderRadius: "var(--mantine-radius-md)" }}
                    leftSection={<Icon size={18} stroke={1.6} />}
                    rightSection={
                      item.badge ? (
                        <Badge size="sm" variant="filled" circle={typeof item.badge === "number"}>
                          {item.badge}
                        </Badge>
                      ) : null
                    }
                  />
                );
              })}
            </Box>
          ))}
        </AppShell.Section>
        {mode === "client" && (
          <AppShell.Section p="sm">
            <Box
              p="md"
              style={{
                borderRadius: "var(--mantine-radius-lg)",
                background: "light-dark(var(--mantine-color-brand-0), var(--mantine-color-dark-6))",
              }}
            >
              <Group gap="xs" mb={4}>
                <ThemeIcon size="sm" radius="xl" color="accent">
                  <Text size="10px" fw={700}>
                    6
                  </Text>
                </ThemeIcon>
                <Text size="sm" fw={600}>
                  Month guarantee
                </Text>
              </Group>
              <Text size="xs" c="dimmed">
                Day 57 of 182. If no written offer arrives, your search continues at no extra cost.
              </Text>
            </Box>
          </AppShell.Section>
        )}
      </AppShell.Navbar>

      <AppShell.Main>
        <Box maw={1320} mx="auto">
          {children}
        </Box>
      </AppShell.Main>
    </AppShell>
  );
}
