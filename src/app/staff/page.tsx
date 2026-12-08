"use client";

import Link from "next/link";
import { Badge, Button, Card, Grid, Group, Progress, SimpleGrid, Stack, Text, Title, Anchor, RingProgress } from "@mantine/core";
import { IconAlertTriangle, IconBriefcase, IconClockExclamation, IconUsers, IconUserPlus } from "@tabler/icons-react";
import { PageHeader, StatCard } from "@/components/ui";
import { recruiterWorkload, staffClients, staffTasks } from "@/lib/mock";

const prColor = { High: "red", Medium: "yellow", Low: "gray" } as const;

export default function StaffOverview() {
  const atRisk = staffClients.filter((c) => c.health < 60);
  return (
    <>
      <PageHeader
        title="Good morning, Sarah"
        description="Your clients, open SLAs and health signals across the book."
        actions={
          <Button component={Link} href="/staff/sourcing" leftSection={<IconBriefcase size={16} />}>
            Source jobs
          </Button>
        }
      />
      <SimpleGrid cols={{ base: 1, xs: 2, lg: 4 }} mb="lg">
        <StatCard label="Active clients" value={staffClients.filter((c) => c.stage !== "Alumni").length} icon={IconUsers} />
        <StatCard label="New this week" value={1} hint="Robert Hayes needs a team" icon={IconUserPlus} color="teal" />
        <StatCard label="At-risk clients" value={atRisk.length} hint="Health score under 60" icon={IconAlertTriangle} color="red" />
        <StatCard label="Approvals > 3 days" value={2} hint="Kevin Brooks, Monica Patel" icon={IconClockExclamation} color="orange" />
      </SimpleGrid>

      <Grid gap="lg">
        <Grid.Col span={{ base: 12, lg: 7 }}>
          <Card id="tasks">
            <Group justify="space-between" mb="md">
              <Title order={4}>Tasks & SLAs</Title>
              <Badge variant="outline">{staffTasks.length} open</Badge>
            </Group>
            <Stack gap="sm">
              {staffTasks.map((t) => (
                <Group key={t.id} justify="space-between" p="sm" wrap="nowrap" style={{ border: "1px solid var(--mantine-color-default-border)", borderRadius: 10 }}>
                  <div>
                    <Text size="sm" fw={600}>
                      {t.title}
                    </Text>
                    <Text size="xs" c="dimmed">
                      SLA: {t.sla}
                    </Text>
                  </div>
                  <Group gap="xs" wrap="nowrap">
                    <Badge color={prColor[t.priority as keyof typeof prColor]} variant="dot">
                      {t.priority}
                    </Badge>
                    <Badge color={t.due === "Overdue" ? "red" : t.due === "Today" ? "orange" : "gray"}>{t.due}</Badge>
                  </Group>
                </Group>
              ))}
            </Stack>
          </Card>
        </Grid.Col>
        <Grid.Col span={{ base: 12, lg: 5 }}>
          <Stack gap="lg">
            <Card>
              <Title order={4} mb="md">
                Recruiter workload
              </Title>
              <Stack>
                {recruiterWorkload.map((r) => {
                  const pct = Math.round((r.clients / r.capacity) * 100);
                  return (
                    <div key={r.name}>
                      <Group justify="space-between" mb={4}>
                        <Text size="sm" fw={500}>
                          {r.name}
                        </Text>
                        <Text size="sm" c="dimmed">
                          {r.clients}/{r.capacity}
                        </Text>
                      </Group>
                      <Progress value={pct} color={pct > 90 ? "red" : pct > 70 ? "yellow" : "green"} />
                    </div>
                  );
                })}
              </Stack>
              <Button variant="light" fullWidth mt="md">
                Reassign clients
              </Button>
            </Card>
            <Card>
              <Group justify="space-between" mb="md">
                <Title order={4}>Health alerts</Title>
                <Anchor component={Link} href="/staff/clients" size="sm">
                  All clients
                </Anchor>
              </Group>
              <Stack gap="sm">
                {atRisk.map((c) => (
                  <Group key={c.id} justify="space-between" wrap="nowrap">
                    <Group gap="sm" wrap="nowrap">
                      <RingProgress size={44} thickness={4} sections={[{ value: c.health, color: "red" }]} label={<Text size="10px" ta="center" fw={700}>{c.health}</Text>} />
                      <div>
                        <Text size="sm" fw={600}>
                          {c.name}
                        </Text>
                        <Text size="xs" c="dimmed">
                          Last login {c.lastLogin} · {c.pendingApprovals} approvals pending
                        </Text>
                      </div>
                    </Group>
                    <Button size="xs" variant="light">
                      Nudge
                    </Button>
                  </Group>
                ))}
              </Stack>
            </Card>
          </Stack>
        </Grid.Col>
      </Grid>
    </>
  );
}
