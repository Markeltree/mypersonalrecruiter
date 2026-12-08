"use client";

import { useState } from "react";
import {
  Alert,
  Avatar,
  Button,
  Card,
  Checkbox,
  Chip,
  Group,
  NumberInput,
  Paper,
  RangeSlider,
  SimpleGrid,
  Stack,
  Stepper,
  Switch,
  TagsInput,
  Text,
  TextInput,
  Textarea,
  ThemeIcon,
  Title,
  Select,
} from "@mantine/core";
import { Dropzone } from "@mantine/dropzone";
import { notifications } from "@mantine/notifications";
import {
  IconCalendarEvent,
  IconCircleCheck,
  IconFileUpload,
  IconLock,
  IconPlayerPlay,
  IconShieldLock,
  IconTarget,
  IconUser,
  IconUsers,
} from "@tabler/icons-react";
import { PageHeader } from "@/components/ui";
import { client, team } from "@/lib/mock";

export default function OnboardingPage() {
  const [active, setActive] = useState(0);
  const [salary, setSalary] = useState<[number, number]>([200, 260]);
  const steps = 6;
  const next = () => setActive((c) => Math.min(c + 1, steps));
  const prev = () => setActive((c) => Math.max(c - 1, 0));

  return (
    <>
      <PageHeader
        title="Onboarding"
        description="Tell us what you want next. Your answers drive job matching and can be edited any time."
      />

      {client.onboardingProgress === 100 && (
        <Alert color="green" icon={<IconCircleCheck size={18} />} mb="lg" title="Onboarding complete">
          You finished onboarding on Oct 14. Changes you make here update your search criteria and your recruiter is notified.
        </Alert>
      )}

      <Card p="xl">
        <Stepper active={active} onStepClick={setActive} size="sm" allowNextStepsSelect>
          <Stepper.Step label="Profile" description="About you" icon={<IconUser size={18} />}>
            <SimpleGrid cols={{ base: 1, sm: 2 }} mt="xl">
              <TextInput label="Full name" defaultValue={client.name} />
              <TextInput label="Current title" defaultValue={client.title} />
              <TextInput label="Location" defaultValue={client.location} />
              <TextInput label="LinkedIn URL" defaultValue="linkedin.com/in/danielreyes" />
              <NumberInput label="Years of experience" defaultValue={16} />
              <Select label="Employment status" data={["Employed", "Between roles", "Notice period"]} defaultValue="Employed" />
            </SimpleGrid>
            <Textarea mt="md" label="In two sentences, what are you looking for?" autosize minRows={2} defaultValue="A VP or COO role leading multi-site operations at a growth-stage company. Prefer logistics, healthcare or energy." />
          </Stepper.Step>

          <Stepper.Step label="Documents" description="Resume & certificates" icon={<IconFileUpload size={18} />}>
            <Stack mt="xl">
              <Dropzone onDrop={() => notifications.show({ title: "Resume uploaded", message: "We'll parse it to prefill your profile.", color: "green" })} radius="lg">
                <Stack align="center" gap={6} py="xl" style={{ pointerEvents: "none" }}>
                  <ThemeIcon size={52} radius="xl" variant="light">
                    <IconFileUpload size={26} />
                  </ThemeIcon>
                  <Text fw={600}>Upload your current resume</Text>
                  <Text size="sm" c="dimmed">
                    PDF or Word. Your coach rewrites it; this is the starting point.
                  </Text>
                </Stack>
              </Dropzone>
              <Paper withBorder p="sm">
                <Group justify="space-between">
                  <Text size="sm">Daniel_Reyes_Resume_2026.pdf</Text>
                  <Text size="xs" c="green" fw={600}>
                    Uploaded Oct 12
                  </Text>
                </Group>
              </Paper>
            </Stack>
          </Stepper.Step>

          <Stepper.Step label="Search criteria" description="Roles, pay, location" icon={<IconTarget size={18} />}>
            <Stack mt="xl" gap="lg">
              <TagsInput label="Target titles" description="Press Enter to add" defaultValue={["VP Operations", "COO", "Head of Operations", "SVP Supply Chain"]} />
              <div>
                <Text size="sm" fw={500} mb={6}>
                  Industries
                </Text>
                <Chip.Group multiple defaultValue={["Logistics", "Healthcare", "Energy"]}>
                  <Group gap="xs">
                    {["Logistics", "Healthcare", "Energy", "Manufacturing", "Retail", "Technology", "Pharma", "Hospitality"].map((i) => (
                      <Chip key={i} value={i} variant="light">
                        {i}
                      </Chip>
                    ))}
                  </Group>
                </Chip.Group>
              </div>
              <div>
                <Group justify="space-between">
                  <Text size="sm" fw={500}>
                    Base salary range
                  </Text>
                  <Text size="sm" fw={600}>
                    ${salary[0]}K – ${salary[1]}K
                  </Text>
                </Group>
                <RangeSlider mt="sm" min={100} max={400} step={5} value={salary} onChange={setSalary} label={(v) => `$${v}K`} minRange={10} />
              </div>
              <SimpleGrid cols={{ base: 1, sm: 2 }}>
                <TagsInput label="Preferred locations" defaultValue={["Miami, FL", "Fort Lauderdale, FL", "Remote (US)"]} />
                <div>
                  <Text size="sm" fw={500} mb={6}>
                    Work mode
                  </Text>
                  <Chip.Group multiple defaultValue={["Remote", "Hybrid"]}>
                    <Group gap="xs">
                      {["Remote", "Hybrid", "Onsite"].map((m) => (
                        <Chip key={m} value={m}>
                          {m}
                        </Chip>
                      ))}
                    </Group>
                  </Chip.Group>
                </div>
              </SimpleGrid>
              <Switch label="Open to relocation for the right role" defaultChecked />
            </Stack>
          </Stepper.Step>

          <Stepper.Step label="Confidentiality" description="Who never sees you" icon={<IconShieldLock size={18} />}>
            <Stack mt="xl">
              <Alert icon={<IconLock size={18} />} color="brand" variant="light">
                Your current employer is never contacted and never notified. Add any other companies we must avoid.
              </Alert>
              <TextInput label="Current employer" defaultValue="Coastline Distribution" />
              <TagsInput label="Companies to exclude" defaultValue={["Coastline Distribution", "Coastline Holdings", "Gulfstream 3PL"]} />
              <Switch label="Share a redacted profile (no name or current employer) with partner agencies" defaultChecked />
              <Switch label="Hide my LinkedIn 'Open to Work' signal from my current employer" defaultChecked />
            </Stack>
          </Stepper.Step>

          <Stepper.Step label="Consent" description="How we act for you" icon={<IconCircleCheck size={18} />}>
            <Stack mt="xl">
              <Text size="sm" c="dimmed">
                No application, outreach or profile sharing happens without your consent. You can change these any time in
                Settings.
              </Text>
              <Checkbox defaultChecked label="My team may apply to jobs I approve in the approval queue, using my approved resume." />
              <Checkbox defaultChecked label="My team may contact hiring managers and recruiters on my behalf using templates I approve." />
              <Checkbox label="My redacted profile may be shared with partner recruiting agencies after I approve each introduction." />
              <Checkbox defaultChecked label="Coaching sessions may be recorded for my own review." />
            </Stack>
          </Stepper.Step>

          <Stepper.Step label="Meet your team" description="Kickoff call" icon={<IconUsers size={18} />}>
            <Stack mt="xl">
              <Paper
                h={220}
                radius="lg"
                style={{
                  background: "linear-gradient(135deg, var(--mantine-color-brand-9), var(--mantine-color-brand-6))",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <Stack align="center" gap="xs">
                  <ThemeIcon size={60} radius="xl" color="white" c="brand.9">
                    <IconPlayerPlay size={28} />
                  </ThemeIcon>
                  <Text c="white" fw={600}>
                    Welcome to My Personal Recruiter (3 min)
                  </Text>
                </Stack>
              </Paper>
              <SimpleGrid cols={{ base: 1, sm: 3 }}>
                {team.map((m) => (
                  <Paper key={m.id} withBorder p="md" ta="center">
                    <Avatar size="lg" color={m.color} radius="xl" mx="auto">
                      {m.initials}
                    </Avatar>
                    <Text fw={600} mt="sm">
                      {m.name}
                    </Text>
                    <Text size="xs" c="brand" fw={600}>
                      {m.role}
                    </Text>
                    <Text size="xs" c="dimmed" mt={6}>
                      {m.bio}
                    </Text>
                  </Paper>
                ))}
              </SimpleGrid>
            </Stack>
          </Stepper.Step>

          <Stepper.Completed>
            <Stack align="center" py="xl" gap="sm">
              <ThemeIcon size={64} radius="xl" color="green" variant="light">
                <IconCircleCheck size={34} />
              </ThemeIcon>
              <Title order={3}>You&apos;re all set</Title>
              <Text c="dimmed" ta="center" maw={460}>
                Your criteria are saved and your team has been notified. Book your kickoff call so Sarah can send your first jobs
                within 3 business days.
              </Text>
              <Button mt="sm" leftSection={<IconCalendarEvent size={16} />}>
                Book kickoff call
              </Button>
            </Stack>
          </Stepper.Completed>
        </Stepper>

        <Group justify="space-between" mt="xl">
          <Button variant="default" onClick={prev} disabled={active === 0}>
            Back
          </Button>
          {active < steps && (
            <Button onClick={next}>{active === steps - 1 ? "Finish onboarding" : "Save & continue"}</Button>
          )}
        </Group>
      </Card>
    </>
  );
}
