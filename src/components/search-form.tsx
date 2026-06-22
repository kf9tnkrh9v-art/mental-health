import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type SearchFormProps = {
  query?: string;
};

export function SearchForm({ query = "" }: SearchFormProps) {
  return (
    <form action="/search" className="flex w-full max-w-2xl gap-2">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          className="pl-9"
          defaultValue={query}
          name="q"
          placeholder="搜索文章标题、标签或正文内容"
          type="search"
        />
      </div>
      <Button type="submit">搜索</Button>
    </form>
  );
}
