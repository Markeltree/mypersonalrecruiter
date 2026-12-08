"use client";

import { useMemo, useState } from "react";
import {
  Badge,
  Box,
  Button,
  Card,
  Drawer,
  Group,
  Modal,
  Paper,
  ScrollArea,
  SegmentedControl,
  Select,
  SimpleGrid,
  Stack,
  Table,
  Text,
  TextInput,
  Textarea,
  Timeline,
  Title,
} from "@mantine/core";
import { DatePickerInput } from "@mantine/dates";
import { useDisclosure } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import {
  IconLayoutKanban,
  IconList,
  IconPlus,
  IconSearch,
  IconUser,
  IconFileText,
  IconCalendar,
  IconWorld,
} from "@tabler/icons-react";
import dayjs from "dayjs";
import { PageHeader, StageBadge, stageColor } from "@/components/ui";
import { applications as seed, stages, type Application, type Stage } from "@/lib/mock";

const closedStages: Stage[] = ["Rejected", "Withdrawn", "On hold", "Accepted"];

export default function ApplicationsPage() {
  const [apps, setApps] = useState<Application[]>(seed);
  const [view, setView] = useState("board");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<string | null>("all");
  const [active, setActive] = useState<Application | null>(null);
  const [addOpen, add] = useDisclosure(false);

  const filtered = useMemo(
    () =>
      apps.filter(
        (a) =>
          (a.title + a.company).toLowerCase().includes(query.toLowerCase()) &&
          (filter === "all" || (filter === "team" ? a.addedBy === "Team" : a.addedBy === "You")),
      ),
    [apps, query, filter],
  );

  const moveTo = (id: string, stage: Stage) => {
    setApps((prev) => prev.map((a) => (a.id === id ? { ...a, stage, lastUpdate: "Just now" } : a)));
    setActive((a) => (a && a.id === id ? { ...a, stage } : a));
  };

  return (
    <>
      <PageHeader
        title="Applications"
        description="Every application your team submitted, plus any you add yourself, in one pipeline."
        actions={
          <Button leftSection={<IconPlus size={16} />} onClick={add.open}>
            Add my own application
          </Button>
        }
      />

      <SimpleGrid cols={{ base: 2, sm: 4 }} mb="lg">
        {[
          { label: "Active", value: apps.filter((a) => !closedStages.includes(a.stage)).length },
          { label: "In interviews", value: apps.filter((a) => ["Interview", "Final"].includes(a.stage)).length },
          { label: "Offers", value: apps.filter((a) => a.stage === "Offer").length },
          { label: "Closed", value: apps.filter((a) => closedStages.includes(a.stage)).length },
        ].map((s) => (
          <Paper key={s.label} withBorder p="md">
            <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
              {s.label}
            </Text>
            <Text fz={24} fw={700}>
              {s.value}
            </Text>
          </Paper>
        ))}
      </SimpleGrid>

      <Group justify="space-between" mb="md">
        <Group gap="sm">
          <TextInput
            placeholder="Search company or title"
            leftSection={<IconSearch size={16} />}
            value={query}
            onChange={(e) => setQuery(e.currentTarget.value)}
            w={260}
          />
          <Select
            value={filter}
            onChange={setFilter}
            allowDeselect={false}
            w={170}
            data={[
              { value: "all", label: "All sources" },
              { value: "team", label: "Applied by team" },
              { value: "you", label: "Added by me" },
            ]}
          />
        </Group>
        <SegmentedControl
          value={view}
          onChange={setView}
          data={[
            { value: "board", label: <Group gap={6} wrap="nowrap"><IconLayoutKanban size={16} /><span>Board</span></Group> },
            { value: "list", label: <Group gap={6} wrap="nowrap"><IconList size={16} /><span>List</span></Group> },
          ]}
        />
      </Group>

      {view === "board" ? (
        <ScrollArea type="auto" offsetScrollbars>
          <Group align="flex-start" wrap="nowrap" gap="md" pb="sm">
            {[...stages, "On hold" as Stage, "Rejected" as Stage].map((stage) => {
              const col = filtered.filter((a) => a.stage === stage);
              return (
                <Box key={stage} w={260} style={{ flexShrink: 0 }}>
                  <Group justify="space-between" mb="xs" px={4}>
                    <Group gap={8}>
                      <Box w={8} h={8} style={{ borderRadius: 8, background: `var(--mantine-color-${stageColor[stage]}-6)` }} />
                      <Text fw={600} size="sm">
                        {stage}
                      </Text>
                    </Group>
                    <Badge variant="default" size="sm">
                      {col.length}
                    </Badge>
                  </Group>
                  <Stack
                    gap="sm"
                    p="xs"
                    mih={160}
                    style={{
                      borderRadius: "var(--mantine-radius-lg)",
                      background: "light-dark(var(--mantine-color-gray-1), var(--mantine-color-dark-7))",
                    }}
                  >
                    {col.map((a) => (
                      <Card key={a.id} padding="sm" radius="md" className="hover-lift" onClick={() => setActive(a)} style={{ cursor: "pointer" }}>
                        <Text fw={600} size="sm">
                          {a.company}
                        </Text>
                        <Text size="xs" c="dimmed">
                          {a.title}
                        </Text>
                        <Group justify="space-between" mt="sm">
                          <Badge size="xs" variant="outline" color={a.addedBy === "You" ? "orange" : "gray"}>
                            {a.addedBy === "You" ? "Added by you" : a.source}
                          </Badge>
                          <Text size="10px" c="dimmed">
                            {a.lastUpdate}
                          </Text>
                        </Group>
                      </Card>
                    ))}
                    {col.length === 0 && (
                      <Text size="xs" c="dimmed" ta="center" py="lg">
                        Nothing here
                      </Text>
                    )}
                  </Stack>
                </Box>
              );
            })}
          </Group>
        </ScrollArea>
      ) : (
        <Card p={0}>
          <Table.ScrollContainer minWidth={800}>
            <Table highlightOnHover verticalSpacing="sm" horizontalSpacing="md">
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Company</Table.Th>
                  <Table.Th>Role</Table.Th>
                  <Table.Th>Status</Table.Th>
                  <Table.Th>Applied</Table.Th>
                  <Table.Th>Source</Table.Th>
                  <Table.Th>Resume</Table.Th>
                  <Table.Th>Updated</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {filtered.map((a) => (
                  <Table.Tr key={a.id} onClick={() => setActive(a)} style={{ cursor: "pointer" }}>
                    <Table.Td fw={600}>{a.company}</Table.Td>
                    <Table.Td>{a.title}</Table.Td>
                    <Table.Td>
                      <StageBadge stage={a.stage} />
                    </Table.Td>
                    <Table.Td>{dayjs(a.appliedOn).format("MMM D")}</Table.Td>
                    <Table.Td>{a.addedBy === "You" ? "You" : a.source}</Table.Td>
                    <Table.Td>{a.resumeVersion}</Table.Td>
                    <Table.Td c="dimmed">{a.lastUpdate}</Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Table.ScrollContainer>
        </Card>
      )}

      <Drawer
        opened={!!active}
        onClose={() => setActive(null)}
        position="right"
        size="md"
        title={
          <div>
            <Title order={4}>{active?.company}</Title>
            <Text size="sm" c="dimmed">
              {active?.title}
            </Text>
          </div>
        }
      >
        {active && (
          <Stack>
            <Group justify="space-between">
              <StageBadge stage={active.stage} />
              <Select
                size="xs"
                w={170}
                label="Update status"
                value={active.stage}
                onChange={(v) => v && moveTo(active.id, v as Stage)}
                data={[...stages, "Accepted", "On hold", "Withdrawn", "Rejected"]}
                allowDeselect={false}
              />
            </Group>
            <Paper withBorder p="md">
              <Stack gap="xs">
                <Group gap="xs">
                  <IconCalendar size={16} />
                  <Text size="sm">Applied {dayjs(active.appliedOn).format("MMM D, YYYY")}</Text>
                </Group>
                <Group gap="xs">
                  <IconWorld size={16} />
                  <Text size="sm">Source: {active.source}</Text>
                </Group>
                <Group gap="xs">
                  <IconFileText size={16} />
                  <Text size="sm">Resume: {active.resumeVersion} · Cover letter: General v2</Text>
                </Group>
                <Group gap="xs">
                  <IconUser size={16} />
                  <Text size="sm">Contact: {active.contact ?? "Not yet identified"}</Text>
                </Group>
              </Stack>
            </Paper>
            <div>
              <Text fw={600} mb="sm">
                Timeline
              </Text>
              <Timeline active={3} bulletSize={14} lineWidth={2}>
                <Timeline.Item title="Approved by you">
                  <Text size="xs" c="dimmed">
                    {dayjs(active.appliedOn).subtract(1, "day").format("MMM D")}
                  </Text>
                </Timeline.Item>
                <Timeline.Item title={`Applied by ${active.addedBy === "You" ? "you" : "Sarah Mitchell"}`}>
                  <Text size="xs" c="dimmed">
                    {dayjs(active.appliedOn).format("MMM D")} · confirmation attached
                  </Text>
                </Timeline.Item>
                <Timeline.Item title="Application viewed">
                  <Text size="xs" c="dimmed">
                    {dayjs(active.appliedOn).add(3, "day").format("MMM D")}
                  </Text>
                </Timeline.Item>
                <Timeline.Item title={`Current: ${active.stage}`}>
                  <Text size="xs" c="dimmed">
                    {active.lastUpdate}
                  </Text>
                </Timeline.Item>
              </Timeline>
            </div>
            <Textarea label="Notes" placeholder="Add a private note…" autosize minRows={3} />
            <Button variant="light">Message Sarah about this application</Button>
          </Stack>
        )}
      </Drawer>

      <Modal opened={addOpen} onClose={add.close} title={<Text fw={700}>Add an application</Text>} centered>
        <Text size="sm" c="dimmed" mb="md">
          Applied somewhere on your own? Add it here so your team sees the full picture and avoids duplicates.
        </Text>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            setApps((prev) => [
              {
                id: `u${Date.now()}`,
                company: String(f.get("company") || "New company"),
                title: String(f.get("title") || "Role"),
                stage: "Applied",
                appliedOn: dayjs().format("YYYY-MM-DD"),
                source: String(f.get("source") || "Company site"),
                resumeVersion: "v3 (Approved)",
                addedBy: "You",
                lastUpdate: "Just now",
              },
              ...prev,
            ]);
            add.close();
            notifications.show({ title: "Application added", message: "It's now on your board.", color: "green" });
          }}
        >
          <Stack>
            <TextInput name="company" label="Company" required />
            <TextInput name="title" label="Job title" required />
            <Select name="source" label="Where did you apply?" data={["Company site", "LinkedIn", "Indeed", "Referral", "Other"]} defaultValue="Company site" />
            <DatePickerInput label="Date applied" placeholder="Pick a date" />
            <TextInput label="Job link" placeholder="https://" />
            <Group justify="flex-end">
              <Button type="submit">Add application</Button>
            </Group>
          </Stack>
        </form>
      </Modal>
    </>
  );
}
