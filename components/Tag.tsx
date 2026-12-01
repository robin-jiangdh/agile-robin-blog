import Link from 'next/link'
import { slug } from 'github-slugger'
interface Props {
  text: string
}

const Tag = ({ text }: Props) => {
  return (
    <Link
      href={`/tags/${slug(text)}`}
      className="text-primary-700 dark:text-primary-400 mr-4 text-sm font-medium underline-offset-4 hover:underline"
    >
      {text}
    </Link>
  )
}

export default Tag
