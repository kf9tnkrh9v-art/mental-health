"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Lock, Unlock } from "lucide-react";

import { Button } from "@/components/ui/button";

const storageKey = "psychology-journey-learning-unlocks";

const sections = [
  {
    title: "第一节：心理学是什么",
    description: "理解心理学的研究对象、证据和科学方法。",
    question: "科学心理学最强调什么？",
    options: ["可检验的证据", "个人直觉", "神秘经验"],
    answer: "可检验的证据"
  },
  {
    title: "第二节：普通心理学基础",
    description: "进入感知觉、学习、记忆、情绪和动机。",
    question: "学习记忆等主题通常属于哪个基础方向？",
    options: ["普通心理学", "资源下载", "网站配置"],
    answer: "普通心理学"
  },
  {
    title: "第三节：发展与社会心理学",
    description: "理解人在时间和关系中的变化。",
    question: "从众、态度和群体影响更接近哪个领域？",
    options: ["社会心理学", "PPT排版", "域名解析"],
    answer: "社会心理学"
  },
  {
    title: "第四节：人格与异常心理学",
    description: "理解个体差异、心理障碍分类和伦理边界。",
    question: "本站关于异常心理学的内容可以替代诊断吗？",
    options: ["不能", "可以", "视心情而定"],
    answer: "不能"
  }
];

function readUnlocked() {
  try {
    const raw = localStorage.getItem(storageKey);
    const parsed = raw ? JSON.parse(raw) : null;
    if (Array.isArray(parsed)) return parsed.filter((item) => Number.isInteger(item));
  } catch {}
  return [0];
}

export function LearningPathUnlock() {
  const [unlocked, setUnlocked] = useState<number[]>([0]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [message, setMessage] = useState<Record<number, string>>({});

  useEffect(() => {
    setUnlocked(readUnlocked());
  }, []);

  function isUnlocked(index: number) {
    return unlocked.includes(index);
  }

  function passSection(index: number) {
    const section = sections[index];
    const answer = answers[index];

    if (answer !== section.answer) {
      setMessage((current) => ({
        ...current,
        [index]: "还没有通过，请再检查一次。"
      }));
      return;
    }

    const nextUnlocked = Array.from(new Set([...unlocked, index, Math.min(index + 1, sections.length - 1)])).sort();
    setUnlocked(nextUnlocked);
    localStorage.setItem(storageKey, JSON.stringify(nextUnlocked));
    setMessage((current) => ({
      ...current,
      [index]: index === sections.length - 1 ? "已通过全部小结。" : "已通过，下一小节已解锁。"
    }));
  }

  return (
    <div className="grid gap-4">
      {sections.map((section, index) => {
        const locked = !isUnlocked(index);

        return (
          <section className="rounded-md border bg-card p-5" key={section.title}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  {locked ? <Lock className="h-4 w-4 text-muted-foreground" /> : <Unlock className="h-4 w-4 text-primary" />}
                  <h3 className="font-semibold">{section.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{section.description}</p>
              </div>
              {unlocked.includes(index + 1) || index === sections.length - 1 ? (
                <CheckCircle2 className="h-5 w-5 text-primary" />
              ) : null}
            </div>

            {locked ? (
              <p className="mt-4 rounded-md bg-muted p-4 text-sm text-muted-foreground">
                请先通过上一小节考试。
              </p>
            ) : (
              <div className="mt-5 rounded-md bg-muted/50 p-4">
                <p className="text-sm font-medium">小结考试：{section.question}</p>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {section.options.map((option) => (
                    <label className="flex items-center gap-2 rounded-md border bg-background p-3 text-sm" key={option}>
                      <input
                        checked={answers[index] === option}
                        name={`quiz-${index}`}
                        onChange={() => setAnswers((current) => ({ ...current, [index]: option }))}
                        type="radio"
                      />
                      {option}
                    </label>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <Button onClick={() => passSection(index)} type="button">
                    提交考试
                  </Button>
                  {message[index] ? (
                    <p className="text-sm text-muted-foreground">{message[index]}</p>
                  ) : null}
                </div>
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
