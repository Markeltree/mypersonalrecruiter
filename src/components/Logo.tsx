import Link from "next/link";
import { Group, Text, ThemeIcon } from "@mantine/core";
import { IconTargetArrow } from "@tabler/icons-react";

export function Logo({ href = "/dashboard" }: { href?: string }) {
  return (
    <Link href={href} aria-label="My Personal Recruiter home">
      <Group gap={10} wrap="nowrap">
        <ThemeIcon size={34} radius="md" variant="gradient" gradient={{ from: "brand.9", to: "brand.6", deg: 135 }}>
          <IconTargetArrow size={20} />
        </ThemeIcon>
        <div>
          <Text fw={700} size="sm" lh={1.1} ff="var(--font-serif)">
            My Personal Recruiter
          </Text>
          <Text size="10px" c="dimmed" lh={1.1} tt="uppercase" fw={600} style={{ letterSpacing: 1 }}>
            Client Portal
          </Text>
        </div>
      </Group>
    </Link>
  );
}
