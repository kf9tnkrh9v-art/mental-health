"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent, MouseEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const loginEndpoint = "/api/auth/callback/credentials";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function login() {
    if (loading) return;

    const nextEmail = email.trim();
    if (!nextEmail || !password) {
      setMessage("请输入管理员账号和密码。");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const result = await signIn("credentials", {
        email: nextEmail,
        password,
        redirect: false,
        callbackUrl: "/admin"
      });

      if (result?.ok) {
        router.replace("/admin");
        router.refresh();
        return;
      }

      setMessage("登录失败，请检查账号或密码。");
    } catch {
      setMessage("登录请求失败，请稍后重试。");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void login();
  }

  function handleButtonClick(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    void login();
  }

  return (
    <form action={loginEndpoint} className="mt-6 grid gap-4" method="post" onSubmit={handleSubmit}>
      <label className="grid gap-2 text-sm font-medium" htmlFor="owner-email">
        管理员账号
        <Input
          autoComplete="username"
          id="owner-email"
          name="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
      </label>
      <label className="grid gap-2 text-sm font-medium" htmlFor="owner-password">
        管理员密码
        <Input
          autoComplete="current-password"
          id="owner-password"
          name="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
      </label>
      <Button disabled={loading} type="submit" onClick={handleButtonClick}>
        {loading ? "登录中..." : "登录"}
      </Button>
      {message ? <p className="text-sm text-red-600">{message}</p> : null}
    </form>
  );
}
