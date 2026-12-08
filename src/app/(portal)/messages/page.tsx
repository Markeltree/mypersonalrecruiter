"use client";

import { useState } from "react";
import {
  ActionIcon,
  Avatar,
  Badge,
  Box,
  Card,
  Divider,
  Group,
  Paper,
  ScrollArea,
  Stack,
  Text,
  Textarea,
  TextInput,
  UnstyledButton,
  Button,
} from "@mantine/core";
import { IconChecks, IconPaperclip, IconPencilPlus, IconSearch, IconSend } from "@tabler/icons-react";
import { PageHeader } from "@/components/ui";
import { team, threads as seed, type Thread } from "@/lib/mock";

const member = (id: string) => team.find((t) => t.id === id)!;

export default function MessagesPage() {
  const [threads, setThreads] = useState<Thread[]>(seed);
  const [activeId, setActiveId] = useState(seed[0].id);
  const [draft, setDraft] = useState("");
  const active = threads.find((t) => t.id === activeId)!;
  const person = member(active.with);

  const send = () => {
    if (!draft.trim()) return;
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeId
          ? {
              ...t,
              lastMessage: `You: ${draft}`,
              when: "Now",
              messages: [...t.messages, { id: String(Date.now()), from: "me", text: draft, time: "Just now" }],
            }
          : t,
      ),
    );
    setDraft("");
  };

  return (
    <>
      <PageHeader
        title="Messages"
        description="Secure conversations with your recruiter, coach and success manager. Replies to email notifications land here too."
        actions={<Button leftSection={<IconPencilPlus size={16} />}>New conversation</Button>}
      />
      <Card p={0} h="calc(100dvh - 230px)" mih={520}>
        <Group h="100%" gap={0} wrap="nowrap" align="stretch">
          <Box w={{ base: 260, md: 330 }} style={{ borderRight: "1px solid var(--mantine-color-default-border)", flexShrink: 0 }}>
            <Box p="sm">
              <TextInput placeholder="Search messages" leftSection={<IconSearch size={16} />} variant="filled" />
            </Box>
            <ScrollArea h="calc(100% - 60px)">
              {threads.map((t) => {
                const m = member(t.with);
                const isActive = t.id === activeId;
                return (
                  <UnstyledButton
                    key={t.id}
                    w="100%"
                    p="md"
                    onClick={() => {
                      setActiveId(t.id);
                      setThreads((prev) => prev.map((x) => (x.id === t.id ? { ...x, unread: 0 } : x)));
                    }}
                    style={{
                      background: isActive ? "var(--mantine-color-brand-light)" : undefined,
                      borderBottom: "1px solid var(--mantine-color-default-border)",
                    }}
                  >
                    <Group wrap="nowrap" align="flex-start" gap="sm">
                      <Avatar color={m.color} radius="xl">
                        {m.initials}
                      </Avatar>
                      <Box style={{ flex: 1, minWidth: 0 }}>
                        <Group justify="space-between" wrap="nowrap">
                          <Text size="sm" fw={600} truncate>
                            {t.subject}
                          </Text>
                          <Text size="xs" c="dimmed" style={{ flexShrink: 0 }}>
                            {t.when}
                          </Text>
                        </Group>
                        <Text size="xs" c="dimmed">
                          {m.name} · {m.role}
                        </Text>
                        <Group justify="space-between" wrap="nowrap" mt={4}>
                          <Text size="xs" truncate c={t.unread ? undefined : "dimmed"} fw={t.unread ? 600 : 400}>
                            {t.lastMessage}
                          </Text>
                          {t.unread > 0 && (
                            <Badge size="xs" circle variant="filled">
                              {t.unread}
                            </Badge>
                          )}
                        </Group>
                      </Box>
                    </Group>
                  </UnstyledButton>
                );
              })}
            </ScrollArea>
          </Box>

          <Stack gap={0} style={{ flex: 1, minWidth: 0 }}>
            <Group p="md" justify="space-between">
              <Group gap="sm">
                <Avatar color={person.color} radius="xl">
                  {person.initials}
                </Avatar>
                <div>
                  <Text fw={600}>{active.subject}</Text>
                  <Text size="xs" c="dimmed">
                    {person.name} · {person.role}
                  </Text>
                </div>
              </Group>
              {active.context && <Badge variant="outline">{active.context}</Badge>}
            </Group>
            <Divider />
            <ScrollArea style={{ flex: 1 }} p="md">
              <Stack gap="md">
                {active.messages.map((m) => {
                  const mine = m.from === "me";
                  return (
                    <Group key={m.id} justify={mine ? "flex-end" : "flex-start"} align="flex-end" wrap="nowrap">
                      {!mine && (
                        <Avatar size="sm" color={person.color} radius="xl">
                          {person.initials}
                        </Avatar>
                      )}
                      <Box maw="70%">
                        <Paper
                          p="sm"
                          radius="lg"
                          bg={mine ? "brand.7" : "light-dark(var(--mantine-color-gray-1), var(--mantine-color-dark-5))"}
                          c={mine ? "white" : undefined}
                        >
                          <Text size="sm">{m.text}</Text>
                        </Paper>
                        <Group gap={4} justify={mine ? "flex-end" : "flex-start"} mt={4}>
                          <Text size="10px" c="dimmed">
                            {m.time}
                          </Text>
                          {mine && <IconChecks size={12} color="var(--mantine-color-brand-5)" />}
                        </Group>
                      </Box>
                    </Group>
                  );
                })}
              </Stack>
            </ScrollArea>
            <Divider />
            <Group p="md" align="flex-end" wrap="nowrap">
              <ActionIcon variant="subtle" color="gray" size="lg" aria-label="Attach file">
                <IconPaperclip size={18} />
              </ActionIcon>
              <Textarea
                style={{ flex: 1 }}
                placeholder={`Message ${person.name.split(" ")[0]}…`}
                autosize
                minRows={1}
                maxRows={4}
                value={draft}
                onChange={(e) => setDraft(e.currentTarget.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send();
                  }
                }}
              />
              <ActionIcon size="lg" onClick={send} aria-label="Send" variant="filled">
                <IconSend size={18} />
              </ActionIcon>
            </Group>
          </Stack>
        </Group>
      </Card>
    </>
  );
}
