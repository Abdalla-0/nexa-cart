"use client";
import { Button } from "@/components/ui/button";
import { TArticleComment } from "@/lib/types";
import { actionGetArticleComments } from "@/server/articles-comments/get";
import { formatDate } from "@/lib/utils";
import { useState } from "react";
import { useTranslations } from "next-intl";

interface Props {
  articleId: string;
  initialComments: TArticleComment[];
  totalCount: number;
  locale: string;
}

const CommentList = ({
  articleId,
  initialComments,
  totalCount,
  locale,
}: Props) => {
  const [comments, setComments] = useState(initialComments);
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const t = useTranslations();

  const loadMore = async () => {
    if (loading) return;
    setLoading(true);

    const result = await actionGetArticleComments(articleId, {
      skip: comments.length,
      take: 5,
    });

    if (result.success) {
      setComments((prev) => [
        ...prev,
        ...(result.data as typeof initialComments),
      ]);
    }
    setLoading(false);
  };

  const handleToggle = async () => {
    if (expanded) {
      setComments(initialComments);
      setExpanded(false);
    } else {
      await loadMore();
      setExpanded(true);
    }
  };

  return (
    <div className="grid divide-y divide-border">
      {comments.length > 0 ? (
        comments.map((comment) => (
          <div key={comment.id} className="flex gap-3 py-4 first:pt-0">
            <div className="size-10 shrink-0 rounded-full bg-muted" />
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium">{comment.name}</span>
                <span className="text-xs text-muted-foreground">
                  {formatDate(comment.createdAt, locale)}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground leading-6">
                {comment.content}
              </p>
            </div>
          </div>
        ))
      ) : (
        <p className="text-sm text-muted-foreground py-4">
          {t("blogPage.article.noComments")}
        </p>
      )}

      {totalCount > initialComments.length && (
        <Button
          variant="link"
          className="w-full mt-2"
          onClick={handleToggle}
          disabled={loading}
        >
          {loading
            ? t("shared.actions.loading")
            : expanded
              ? t("shared.actions.less")
              : t("shared.actions.readMore")}
        </Button>
      )}
    </div>
  );
};

export default CommentList;
