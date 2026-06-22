import type { Metadata } from "next";

import { LoginForm } from "@/components/login-form";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "登录",
  description: "站长登录入口。"
};

export default function LoginPage() {
  return (
    <>
      <PageHeader description="当前网站不开放注册。只有站长账号可以登录后台。" eyebrow="Auth" title="站长登录" />
      <section className="container py-12 md:py-16">
        <div className="max-w-xl rounded-md border bg-card p-6">
          <h2 className="text-xl font-semibold">ROLE_OWNER 登录</h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            登录成功后会进入后台，非站长账号无法访问管理区域。
          </p>
          <LoginForm />
        </div>
      </section>
    </>
  );
}
