import { ArrowRight, Tag } from "lucide-react";
import Image, { StaticImageData } from "next/image";
import { Button } from "../ui/button";
import { Link } from "@/i18n/navigation";
import { Routes } from "@/constants/enums";
type Blog = {
  id: number;
  slug: string;
  title: string;
  imgSrc: StaticImageData | string;
  category: string;
  month: string;
};
type props = {
  blog: Blog;
  actionText?: string;
};
const BlogCard = ({ blog, actionText }: props) => {
  return (
    <div
      key={blog.id}
      className="group bg-card rounded-lg overflow-hidden hover:shadow-hover transition-shadow duration-300"
    >
      <Link href={`${Routes.BLOGS}/${blog.slug}`}>
        <Image
          src={blog.imgSrc}
          alt={blog.title}
          width={1060}
          height={810}
          className="w-full h-81 object-cover"
        />
      </Link>
      <div className="border border-border p-6">
        <div className="flex items-center gap-2 text-muted">
          <Tag size={16} />
          {blog.category}
        </div>
        <h3 className="text-base font-semibold group-hover:text-primary-hard transition-colors mb-5 mt-2 line-clamp-2 min-h-12">
          {blog.title}
        </h3>
        <Button variant="link" className="no-underline p-0!" asChild>
          <Link href={`${Routes.BLOGS}/${blog.slug}`}>
            {actionText}
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default BlogCard;
