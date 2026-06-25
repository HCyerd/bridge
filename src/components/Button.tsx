import { cn } from '@/lib/utils'
export const Button = ({ className, variant = 'primary', ...props }: any) => {
  const variants: any = {
    primary: 'bg-primary text-white hover:bg-primary/90 dark:bg-secondary dark:text-black',
    secondary: 'bg-secondary text-black hover:bg-secondary/80 dark:bg-primary dark:text-white',
  }
  return <button className={cn('px-6 py-3 rounded-md font-medium', variants[variant], className)} {...props} />
}
