"use client";

import { useMemo, useState } from "react";
import { Avatar, Badge, Card, Group, Progress, Select, Table, Text, TextInput, Menu, ActionIcon } from "@mantine/core";
import { IconDots, IconSearch } from "@tabler/icons-react";
import { PageHeader } from "@/components/ui";
import { staffClients } from "@/lib/mock";

const stageColor = {
  Onboarding: "gray",
  Branding: "orange",
  "Active search": "blue",
  Interviewing: "grape",
  Offer: "green",
  Alumni: "teal",
} as const;
const planColor = { Basic: "gray", Standard: "brand", Premium: "yellow" } as const;

export default function StaffClients() {
  const [q, setQ] = useState("");
  const [stage, setStage] = useState<string | null>(null);
  const rows = useMemo(
    () => staffClients.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()) && (!stage || c.stage === stage)),
    [q, stage],
  );
  return (
    <>
      <PageHeader title="Clients" description="Every client with plan, stage, assigned team, health score and guarantee clock." />
      <Group mb="md">
        <TextInput placeholder="Search clients" leftSection={<IconSearch size={16} />} value={q} onChange={(e) => setQ(e.currentTarget.value)} w={260} />
        <Select placeholder="All stages" data={Object.keys(stageColor)} value={stage} onChange={setStage} clearable w={200} />
      </Group>
      <Card p={0}>
        <Table.ScrollContainer minWidth={1000}>
          <Table verticalSpacing="sm" horizontalSpacing="md" highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Client</Table.Th>
                <Table.Th>Plan</Table.Th>
                <Table.Th>Stage</Table.Th>
                <Table.Th>Recruiter</Table.Th>
                <Table.Th>Coach</Table.Th>
                <Table.Th>Health</Table.Th>
                <Table.Th>Guarantee</Table.Th>
                <Table.Th>Pending</Table.Th>
                <Table.Th />
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {rows.map((c) => (
                <Table.Tr key={c.id}>
                  <Table.Td>
                    <Group gap="sm" wrap="nowrap">
                      <Avatar radius="xl" color="brand">
                        {c.name
                          .split(" ")
                          .map((s) => s[0])
                          .join("")}
                      </Avatar>
                      <div>
                        <Text size="sm" fw={600}>
                          {c.name}
                        </Text>
                        <Text size="xs" c="dimmed">
                          {c.title}
                        </Text>
                      </div>
                    </Group>
                  </Table.Td>
                  <Table.Td>
                    <Badge color={planColor[c.plan]}>{c.plan}</Badge>
                  </Table.Td>
                  <Table.Td>
                    <Badge color={stageColor[c.stage]} variant="dot">
                      {c.stage}
                    </Badge>
                  </Table.Td>
                  <Table.Td c={c.recruiter === "Unassigned" ? "red" : undefined}>{c.recruiter}</Table.Td>
                  <Table.Td c={c.coach === "Unassigned" ? "red" : undefined}>{c.coach}</Table.Td>
                  <Table.Td w={140}>
                    <Group gap="xs" wrap="nowrap">
                      <Progress value={c.health} color={c.health < 60 ? "red" : c.health < 80 ? "yellow" : "green"} w={70} />
                      <Text size="xs" fw={600}>
                        {c.health}
                      </Text>
                    </Group>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">Day {c.daysIn}/182</Text>
                  </Table.Td>
                  <Table.Td>{c.pendingApprovals > 0 ? <Badge color={c.pendingApprovals > 8 ? "red" : "gray"}>{c.pendingApprovals}</Badge> : "—"}</Table.Td>
                  <Table.Td>
                    <Menu position="bottom-end">
                      <Menu.Target>
                        <ActionIcon variant="subtle" color="gray" aria-label="Actions">
                          <IconDots size={16} />
                        </ActionIcon>
                      </Menu.Target>
                      <Menu.Dropdown>
                        <Menu.Item>Open client</Menu.Item>
                        <Menu.Item>Send jobs</Menu.Item>
                        <Menu.Item>Reassign</Menu.Item>
                        <Menu.Item>Message</Menu.Item>
                      </Menu.Dropdown>
                    </Menu>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
      </Card>
    </>
  );
}
