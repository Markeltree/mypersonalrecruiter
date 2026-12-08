"use client";

import { useState } from "react";
import {
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  Drawer,
  Grid,
  Group,
  Menu,
  Paper,
  Progress,
  Stack,
  Table,
  Tabs,
  Text,
  Textarea,
  ThemeIcon,
  Title,
  ActionIcon,
  type MantineColor,
} from "@mantine/core";
import { Dropzone } from "@mantine/dropzone";
import { notifications } from "@mantine/notifications";
import {
  IconBrandLinkedin,
  IconCheck,
  IconDots,
  IconDownload,
  IconEye,
  IconFileText,
  IconPlayerPlay,
  IconUpload,
  IconHistory,
} from "@tabler/icons-react";
import { PageHeader } from "@/components/ui";
import { documents as seed, type DocItem } from "@/lib/mock";

const statusColor: Record<DocItem["status"], MantineColor> = {
  Approved: "green",
  "Needs your review": "orange",
  "In progress": "blue",
  "Changes requested": "red",
};

const linkedinChecklist = [
  { label: "Professional headshot and banner", done: true },
  { label: "Headline rewritten for target roles", done: true },
  { label: "About section approved", done: true },
  { label: "Experience bullets quantified", done: true },
  { label: "Skills reordered (top 3 pinned)", done: false },
  { label: "Open to Work set to recruiters only", done: false },
  { label: "3 recommendations requested", done: false },
];

const videos = [
  { title: "Optimizing your headline", length: "6:12" },
  { title: "Writing an About section that converts", length: "9:40" },
  { title: "Engaging with hiring managers", length: "7:05" },
  { title: "Posting cadence for executives", length: "5:28" },
];

export default function DocumentsPage() {
  const [docs, setDocs] = useState(seed);
  const [reviewing, setReviewing] = useState<DocItem | null>(null);
  const done = linkedinChecklist.filter((c) => c.done).length;

  const setStatus = (id: string, status: DocItem["status"]) => {
    setDocs((d) => d.map((x) => (x.id === id ? { ...x, status } : x)));
    setReviewing(null);
    notifications.show({
      title: status === "Approved" ? "Document approved" : "Changes requested",
      message: status === "Approved" ? "This is now the version your team uses." : "Marcus will send a new version.",
      color: status === "Approved" ? "green" : "orange",
    });
  };

  return (
    <>
      <PageHeader
        title="Documents & branding"
        description="Your resume, cover letters, thank-you letters and LinkedIn content. Review each version and approve the one your team should use."
      />

      <Tabs defaultValue="library" keepMounted={false}>
        <Tabs.List mb="lg">
          <Tabs.Tab value="library" leftSection={<IconFileText size={16} />}>
            Library
          </Tabs.Tab>
          <Tabs.Tab value="linkedin" leftSection={<IconBrandLinkedin size={16} />}>
            LinkedIn optimization
          </Tabs.Tab>
          <Tabs.Tab value="videos" leftSection={<IconPlayerPlay size={16} />}>
            Video series
          </Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="library">
          <Card p={0} mb="lg">
            <Table.ScrollContainer minWidth={760}>
              <Table verticalSpacing="sm" horizontalSpacing="md" highlightOnHover>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>Document</Table.Th>
                    <Table.Th>Type</Table.Th>
                    <Table.Th>Version</Table.Th>
                    <Table.Th>Status</Table.Th>
                    <Table.Th>Updated</Table.Th>
                    <Table.Th />
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {docs.map((d) => (
                    <Table.Tr key={d.id}>
                      <Table.Td>
                        <Group gap="sm" wrap="nowrap">
                          <ThemeIcon variant="light" radius="md">
                            <IconFileText size={16} />
                          </ThemeIcon>
                          <div>
                            <Text size="sm" fw={600}>
                              {d.name}
                            </Text>
                            <Text size="xs" c="dimmed">
                              by {d.author}
                            </Text>
                          </div>
                        </Group>
                      </Table.Td>
                      <Table.Td>{d.type}</Table.Td>
                      <Table.Td>
                        <Badge variant="outline" color="gray">
                          {d.version}
                        </Badge>
                      </Table.Td>
                      <Table.Td>
                        <Badge color={statusColor[d.status]}>{d.status}</Badge>
                      </Table.Td>
                      <Table.Td c="dimmed">{d.updated}</Table.Td>
                      <Table.Td>
                        <Group gap="xs" justify="flex-end" wrap="nowrap">
                          {d.status === "Needs your review" ? (
                            <Button size="xs" onClick={() => setReviewing(d)}>
                              Review
                            </Button>
                          ) : (
                            <Button size="xs" variant="default" leftSection={<IconEye size={14} />} onClick={() => setReviewing(d)}>
                              Open
                            </Button>
                          )}
                          <Menu position="bottom-end">
                            <Menu.Target>
                              <ActionIcon variant="subtle" color="gray" aria-label="More">
                                <IconDots size={16} />
                              </ActionIcon>
                            </Menu.Target>
                            <Menu.Dropdown>
                              <Menu.Item leftSection={<IconDownload size={14} />}>Download .docx</Menu.Item>
                              <Menu.Item leftSection={<IconDownload size={14} />}>Download PDF</Menu.Item>
                              <Menu.Item leftSection={<IconHistory size={14} />}>Version history</Menu.Item>
                            </Menu.Dropdown>
                          </Menu>
                        </Group>
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Table.ScrollContainer>
          </Card>

          <Dropzone
            onDrop={(files) =>
              notifications.show({ title: "Uploaded", message: `${files.length} file(s) added to your library.`, color: "green" })
            }
            maxSize={10 * 1024 ** 2}
            accept={[
              "application/pdf",
              "application/msword",
              "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
              "image/png",
              "image/jpeg",
            ]}
            radius="lg"
          >
            <Group justify="center" gap="lg" mih={110} style={{ pointerEvents: "none" }}>
              <ThemeIcon size={48} radius="xl" variant="light">
                <IconUpload size={24} />
              </ThemeIcon>
              <div>
                <Text fw={600}>Drop files here or click to upload</Text>
                <Text size="sm" c="dimmed">
                  Old resumes, certificates or references. PDF, Word or images up to 10 MB.
                </Text>
              </div>
            </Group>
          </Dropzone>
        </Tabs.Panel>

        <Tabs.Panel value="linkedin">
          <Grid gap="lg">
            <Grid.Col span={{ base: 12, md: 7 }}>
              <Card>
                <Group justify="space-between" mb="xs">
                  <Title order={4}>Profile checklist</Title>
                  <Text size="sm" fw={600}>
                    {done}/{linkedinChecklist.length}
                  </Text>
                </Group>
                <Progress value={(done / linkedinChecklist.length) * 100} mb="lg" color="accent" />
                <Stack gap="sm">
                  {linkedinChecklist.map((c) => (
                    <Checkbox key={c.label} label={c.label} defaultChecked={c.done} />
                  ))}
                </Stack>
              </Card>
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 5 }}>
              <Card>
                <Title order={5} mb="sm">
                  Approved headline
                </Title>
                <Paper withBorder p="md" bg="light-dark(var(--mantine-color-gray-0), var(--mantine-color-dark-6))">
                  <Text size="sm">
                    VP Operations | Multi-site Supply Chain & 3PL Leader | Cut operating costs $4.2M while scaling to 5 DCs | Lean
                    Six Sigma Black Belt
                  </Text>
                </Paper>
                <Button variant="light" mt="md" fullWidth>
                  Copy to clipboard
                </Button>
              </Card>
            </Grid.Col>
          </Grid>
        </Tabs.Panel>

        <Tabs.Panel value="videos">
          <Grid gap="lg">
            {videos.map((v, i) => (
              <Grid.Col key={v.title} span={{ base: 12, sm: 6, lg: 3 }}>
                <Card className="hover-lift" padding={0}>
                  <Group
                    h={140}
                    justify="center"
                    style={{
                      background: `linear-gradient(135deg, var(--mantine-color-brand-9), var(--mantine-color-brand-${5 + (i % 3)}))`,
                      borderTopLeftRadius: "var(--mantine-radius-lg)",
                      borderTopRightRadius: "var(--mantine-radius-lg)",
                    }}
                  >
                    <ThemeIcon size={48} radius="xl" color="white" c="brand.9">
                      <IconPlayerPlay size={22} />
                    </ThemeIcon>
                  </Group>
                  <Stack gap={2} p="md">
                    <Text size="xs" c="dimmed">
                      Episode {i + 1} · {v.length}
                    </Text>
                    <Text fw={600} size="sm">
                      {v.title}
                    </Text>
                  </Stack>
                </Card>
              </Grid.Col>
            ))}
          </Grid>
        </Tabs.Panel>
      </Tabs>

      <Drawer
        opened={!!reviewing}
        onClose={() => setReviewing(null)}
        position="right"
        size="xl"
        title={
          <Group gap="sm">
            <Title order={4}>{reviewing?.name}</Title>
            <Badge variant="outline" color="gray">
              {reviewing?.version}
            </Badge>
          </Group>
        }
      >
        {reviewing && (
          <Grid gap="lg">
            <Grid.Col span={{ base: 12, md: 8 }}>
              <Paper withBorder p="xl" mih={520} style={{ fontFamily: "var(--font-serif)" }}>
                <Text fw={700} size="xl" ta="center">
                  DANIEL REYES
                </Text>
                <Text size="sm" ta="center" c="dimmed" mb="lg">
                  Miami, FL · daniel.reyes@example.com · linkedin.com/in/danielreyes
                </Text>
                <Text size="sm" mb="md">
                  Dear Hiring Manager,
                </Text>
                <Text size="sm" mb="md">
                  Over fifteen years I have built and run operations teams that grow faster than the business around them. At
                  Coastline Distribution I consolidated eleven 3PL contracts into three, saving $4.2M a year while opening two new
                  distribution centers on schedule.
                </Text>
                <Text size="sm" mb="md" style={{ background: "var(--mantine-color-yellow-light)" }}>
                  I am drawn to your company because of its plan to expand into four new markets, and I would bring a proven
                  playbook for standing up regional operations quickly and safely.
                </Text>
                <Text size="sm">I would welcome the chance to discuss how I can help your team reach its next stage.</Text>
              </Paper>
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 4 }}>
              <Stack>
                <Text fw={600}>Comments</Text>
                <Paper withBorder p="sm">
                  <Group gap="xs" mb={4}>
                    <Avatar size="sm" color="accent" radius="xl">
                      MC
                    </Avatar>
                    <Text size="sm" fw={600}>
                      Marcus Chen
                    </Text>
                  </Group>
                  <Text size="sm">Highlighted paragraph gets tailored per application. Everything else stays fixed.</Text>
                </Paper>
                <Textarea placeholder="Add a comment or request a change…" autosize minRows={3} />
                {reviewing.status !== "Approved" ? (
                  <>
                    <Button color="green" leftSection={<IconCheck size={16} />} onClick={() => setStatus(reviewing.id, "Approved")}>
                      Approve this version
                    </Button>
                    <Button variant="light" color="orange" onClick={() => setStatus(reviewing.id, "Changes requested")}>
                      Request changes
                    </Button>
                  </>
                ) : (
                  <Badge color="green" size="lg" leftSection={<IconCheck size={14} />}>
                    Approved version
                  </Badge>
                )}
                <Group grow>
                  <Button variant="default" leftSection={<IconDownload size={14} />}>
                    Word
                  </Button>
                  <Button variant="default" leftSection={<IconDownload size={14} />}>
                    PDF
                  </Button>
                </Group>
              </Stack>
            </Grid.Col>
          </Grid>
        )}
      </Drawer>
    </>
  );
}
