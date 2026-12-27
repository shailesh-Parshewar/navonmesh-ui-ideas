import { createFileRoute } from '@tanstack/react-router'
import { IdeaOneExperience } from '../components/IdeaOneExperience'

export const Route = createFileRoute('/idea-1')({
  component: () => <IdeaOneExperience theme="highway" />,
})
