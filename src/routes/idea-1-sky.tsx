import { createFileRoute } from '@tanstack/react-router'
import { IdeaOneExperience } from '../components/IdeaOneExperience'

export const Route = createFileRoute('/idea-1-sky')({
  component: () => <IdeaOneExperience theme="sky" />,
})
