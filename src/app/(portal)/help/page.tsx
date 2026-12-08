"use client";

import { useState } from "react";
import { Accordion, Button, Card, Grid, Group, Select, Stack, Text, TextInput, Textarea, ThemeIcon, Title } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconBook2, IconCalendarEvent, IconLifebuoy, IconSearch } from "@tabler/icons-react";
import { PageHeader } from "@/components/ui";

const faqs = [
  { q: "Will you apply to jobs without asking me?", a: "No. Your team only applies to jobs you approve, or jobs that match an auto-approve rule you set up yourself." },
  { q: "Can I keep applying on my own?", a: "Yes. Add those applications to your tracker so your team avoids duplicates and can help you prepare." },
  { q: "What if the jobs I'm getting aren't relevant?", a: "Reject them with a reason, or tell your recruiter. The reasons recalibrate your search automatically." },
  { q: "Will my current employer find out?", a: "Your current employer is on a permanent block-list. We never contact or notify them, and partner agencies see a redacted profile." },
  { q: "Do you negotiate salary for me?", a: "Your coach prepares you for negotiation with benchmarks, scripts and a worksheet. You speak with the employer directly." },
  { q: "How does the 6-month guarantee work?", a: "If you don't get a written offer within six months of active participation, services continue at no extra charge until you do." },
];

export default function HelpPage() {
  const [q, setQ] = useState("");
  const list = faqs.filter((f) => (f.q + f.a).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHeader title="Help center" description="Answers to common questions, or reach a person." />
      <Grid gap="lg">
        <Grid.Col span={{ base: 12, lg: 7 }}>
          <TextInput size="md" placeholder="Search help articles" leftSection={<IconSearch size={18} />} value={q} onChange={(e) => setQ(e.currentTarget.value)} mb="lg" />
          <Accordion variant="separated" radius="md">
            {list.map((f) => (
              <Accordion.Item key={f.q} value={f.q}>
                <Accordion.Control>
                  <Text fw={600} size="sm">
                    {f.q}
                  </Text>
                </Accordion.Control>
                <Accordion.Panel>
                  <Text size="sm">{f.a}</Text>
                </Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion>
          {list.length === 0 && (
            <Text c="dimmed" ta="center" py="xl">
              No articles match. Try submitting a ticket.
            </Text>
          )}
        </Grid.Col>
        <Grid.Col span={{ base: 12, lg: 5 }}>
          <Stack>
            <Group grow>
              <Card className="hover-lift">
                <ThemeIcon variant="light" size="lg" mb="sm">
                  <IconCalendarEvent size={18} />
                </ThemeIcon>
                <Text fw={600} size="sm">
                  Book a call
                </Text>
                <Text size="xs" c="dimmed">
                  15 minutes with Priya
                </Text>
              </Card>
              <Card className="hover-lift">
                <ThemeIcon variant="light" color="teal" size="lg" mb="sm">
                  <IconBook2 size={18} />
                </ThemeIcon>
                <Text fw={600} size="sm">
                  Guides
                </Text>
                <Text size="xs" c="dimmed">
                  Getting the most from MPR
                </Text>
              </Card>
            </Group>
            <Card>
              <Group gap="xs" mb="md">
                <IconLifebuoy size={20} />
                <Title order={4}>Submit a ticket</Title>
              </Group>
              <Stack>
                <Select label="Topic" data={["Billing", "Job matches", "Documents", "Technical issue", "Other"]} defaultValue="Job matches" />
                <TextInput label="Subject" />
                <Textarea label="Details" autosize minRows={4} />
                <Button onClick={() => notifications.show({ title: "Ticket submitted", message: "We reply within 1 business day.", color: "green" })}>Submit</Button>
              </Stack>
            </Card>
          </Stack>
        </Grid.Col>
      </Grid>
    </>
  );
}
