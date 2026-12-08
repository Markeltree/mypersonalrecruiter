"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Anchor, Button, Checkbox, Divider, Group, PasswordInput, Stack, Text, TextInput, Title } from "@mantine/core";
import { IconBrandGoogle, IconBrandLinkedin } from "@tabler/icons-react";
import { AuthFrame } from "../AuthFrame";

export default function LoginPage() {
  const router = useRouter();
  return (
    <AuthFrame>
      <Title order={2}>Welcome back</Title>
      <Text c="dimmed" size="sm" mt={4} mb="xl">
        Sign in to your client portal.
      </Text>
      <Group grow mb="md">
        <Button variant="default" leftSection={<IconBrandGoogle size={18} />}>
          Google
        </Button>
        <Button variant="default" leftSection={<IconBrandLinkedin size={18} />}>
          LinkedIn
        </Button>
      </Group>
      <Divider label="or continue with email" labelPosition="center" my="lg" />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          router.push("/dashboard");
        }}
      >
        <Stack>
          <TextInput label="Email" placeholder="you@company.com" defaultValue="daniel.reyes@example.com" required type="email" />
          <PasswordInput label="Password" placeholder="Your password" defaultValue="demo-password" required />
          <Group justify="space-between">
            <Checkbox label="Keep me signed in" defaultChecked />
            <Anchor size="sm" href="#">
              Forgot password?
            </Anchor>
          </Group>
          <Button type="submit" size="md" fullWidth>
            Sign in
          </Button>
        </Stack>
      </form>
      <Text ta="center" size="sm" mt="xl">
        New to My Personal Recruiter?{" "}
        <Anchor component={Link} href="/signup" fw={600}>
          Create an account
        </Anchor>
      </Text>
      <Text ta="center" size="xs" c="dimmed" mt="md">
        Team member?{" "}
        <Anchor component={Link} href="/staff" size="xs">
          Open staff console
        </Anchor>
      </Text>
    </AuthFrame>
  );
}
