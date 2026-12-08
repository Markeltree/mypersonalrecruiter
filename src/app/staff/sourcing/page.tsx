"use client";

import { useState } from "react";
import {
  Badge,
  Button,
  Card,
  Checkbox,
  Grid,
  Group,
  NumberInput,
  Select,
  Stack,
  Table,
  Text,
  TextInput,
  Textarea,
  Title,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconPlus, IconSend } from "@tabler/icons-react";
import { PageHeader } from "@/components/ui";
import { pendingJobs, staffClients, type Job } from "@/lib/mock";

export default function Sourcing() {
  const [jobs, setJobs] = useState<Job[]>(pendingJobs);
  const [picked, setPicked] = useState<string[]>([]);
  const [clientName, setClientName] = useState<string | null>("Daniel Reyes");

  return (
    <>
      <PageHeader title="Job sourcing" description="Capture jobs from boards or outreach, tag them to a client and send batches to their approval queue." />
      <Grid gap="lg">
        <Grid.Col span={{ base: 12, lg: 4 }}>
          <Card>
            <Title order={4} mb="md">
              Add a job
            </Title>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                setJobs((j) => [
                  {
                    id: `n${Date.now()}`,
                    title: String(f.get("title")),
                    company: String(f.get("company")),
                    location: String(f.get("location") || "Remote (US)"),
                    workMode: "Remote",
                    salary: String(f.get("salary") || "") || undefined,
                    match: Number(f.get("match") || 80),
                    source: String(f.get("source") || "LinkedIn"),
                    rationale: String(f.get("rationale") || ""),
                    postedDays: 0,
                    industry: "—",
                  },
                  ...j,
                ]);
                e.currentTarget.reset();
              }}
            >
              <Stack>
                <TextInput name="url" label="Job link" placeholder="Paste a LinkedIn, Indeed or company URL" />
                <TextInput name="title" label="Title" required />
                <TextInput name="company" label="Company" required />
                <Group grow>
                  <TextInput name="location" label="Location" />
                  <TextInput name="salary" label="Salary" />
                </Group>
                <Group grow>
                  <Select name="source" label="Source" data={["LinkedIn", "Indeed", "Glassdoor", "Dice", "Hiring manager outreach", "Recruiting network"]} defaultValue="LinkedIn" />
                  <NumberInput name="match" label="Match %" defaultValue={85} min={0} max={100} />
                </Group>
                <Textarea name="rationale" label="Fit rationale (client sees this)" autosize minRows={2} />
                <Button type="submit" leftSection={<IconPlus size={16} />}>
                  Add to list
                </Button>
              </Stack>
            </form>
          </Card>
        </Grid.Col>
        <Grid.Col span={{ base: 12, lg: 8 }}>
          <Card p={0}>
            <Group justify="space-between" p="lg">
              <Select label="Send to client" data={staffClients.filter((c) => c.stage !== "Alumni").map((c) => c.name)} value={clientName} onChange={setClientName} w={240} />
              <Button
                leftSection={<IconSend size={16} />}
                disabled={!picked.length || !clientName}
                onClick={() => {
                  notifications.show({ title: `Sent ${picked.length} jobs`, message: `They are now in ${clientName}'s approval queue.`, color: "green" });
                  setPicked([]);
                }}
              >
                Send {picked.length || ""} to approval queue
              </Button>
            </Group>
            <Table.ScrollContainer minWidth={700}>
              <Table verticalSpacing="sm" horizontalSpacing="md" highlightOnHover>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th w={40}>
                      <Checkbox
                        aria-label="Select all"
                        checked={picked.length === jobs.length && jobs.length > 0}
                        indeterminate={picked.length > 0 && picked.length < jobs.length}
                        onChange={(e) => setPicked(e.currentTarget.checked ? jobs.map((j) => j.id) : [])}
                      />
                    </Table.Th>
                    <Table.Th>Job</Table.Th>
                    <Table.Th>Location</Table.Th>
                    <Table.Th>Salary</Table.Th>
                    <Table.Th>Source</Table.Th>
                    <Table.Th>Match</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {jobs.map((j) => (
                    <Table.Tr key={j.id} bg={picked.includes(j.id) ? "var(--mantine-color-brand-light)" : undefined}>
                      <Table.Td>
                        <Checkbox
                          aria-label={`Select ${j.title}`}
                          checked={picked.includes(j.id)}
                          onChange={(e) => setPicked((p) => (e.currentTarget.checked ? [...p, j.id] : p.filter((x) => x !== j.id)))}
                        />
                      </Table.Td>
                      <Table.Td>
                        <Text size="sm" fw={600}>
                          {j.title}
                        </Text>
                        <Text size="xs" c="dimmed">
                          {j.company}
                        </Text>
                      </Table.Td>
                      <Table.Td>{j.location}</Table.Td>
                      <Table.Td>{j.salary ?? "—"}</Table.Td>
                      <Table.Td>{j.source}</Table.Td>
                      <Table.Td>
                        <Badge color={j.match >= 88 ? "green" : j.match >= 78 ? "teal" : "yellow"}>{j.match}%</Badge>
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Table.ScrollContainer>
          </Card>
        </Grid.Col>
      </Grid>
    </>
  );
}
