import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'subscriber',
  title: 'Subscriber',
  type: 'document',
  fields: [
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: 'preferences',
      title: 'Category Preferences',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Hackathons', value: 'hackathon' },
          { title: 'Events', value: 'event' },
          { title: 'Scholarships', value: 'scholarship' },
          { title: 'Grants', value: 'grant' },
          { title: 'Conferences', value: 'conference' },
          { title: 'Courses', value: 'course' },
        ],
      },
    }),
    defineField({
      name: 'frequency',
      title: 'Email Frequency',
      type: 'string',
      options: {
        list: [
          { title: 'Instant (New Opportunities)', value: 'instant' },
          { title: 'Weekly Digest', value: 'weekly' },
        ],
      },
      initialValue: 'weekly',
    }),
    defineField({
      name: 'subscribedAt',
      title: 'Subscribed At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: 'verified',
      title: 'Email Verified',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'active',
      title: 'Active',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'email',
      frequency: 'frequency',
      active: 'active',
    },
    prepare({ title, frequency, active }) {
      return {
        title,
        subtitle: `${frequency} • ${active ? 'Active' : 'Unsubscribed'}`,
      }
    },
  },
})
