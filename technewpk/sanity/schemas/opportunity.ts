import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'opportunity',
  title: 'Opportunity',
  type: 'document',
  fields: [
    // Basic Information
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required().max(100),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Short Description',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().max(300),
      description: 'Brief summary for cards and previews (max 300 chars)',
    }),
    defineField({
      name: 'body',
      title: 'Full Description',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Detailed information (optional)',
    }),

    // Classification
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Hackathon', value: 'hackathon' },
          { title: 'Event & Meetup', value: 'event' },
          { title: 'Scholarship', value: 'scholarship' },
          { title: 'Grant & Funding', value: 'grant' },
          { title: 'Conference', value: 'conference' },
          { title: 'Course & Certification', value: 'course' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags',
      },
      description: 'E.g., AI, Web Development, Fintech, etc.',
    }),

    // Location & Format
    defineField({
      name: 'locationType',
      title: 'Location Type',
      type: 'string',
      options: {
        list: [
          { title: 'In-Person', value: 'in-person' },
          { title: 'Online', value: 'online' },
          { title: 'Hybrid', value: 'hybrid' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'city',
      title: 'City',
      type: 'string',
      options: {
        list: [
          { title: 'Lahore', value: 'lahore' },
          { title: 'Karachi', value: 'karachi' },
          { title: 'Islamabad', value: 'islamabad' },
          { title: 'Peshawar', value: 'peshawar' },
          { title: 'Faisalabad', value: 'faisalabad' },
          { title: 'Multan', value: 'multan' },
          { title: 'Quetta', value: 'quetta' },
          { title: 'National', value: 'national' },
          { title: 'International', value: 'international' },
        ],
      },
      hidden: ({ document }) => document?.locationType === 'online',
      description: 'Required for in-person/hybrid events',
    }),
    defineField({
      name: 'venue',
      title: 'Venue',
      type: 'string',
      hidden: ({ document }) => document?.locationType === 'online',
      description: 'Specific location name (optional)',
    }),

    // Dates
    defineField({
      name: 'deadline',
      title: 'Application/Registration Deadline',
      type: 'datetime',
      description: 'Leave empty for rolling or ongoing opportunities',
    }),
    defineField({
      name: 'deadlineType',
      title: 'Deadline Type',
      type: 'string',
      options: {
        list: [
          { title: 'Fixed Date', value: 'fixed' },
          { title: 'Rolling', value: 'rolling' },
          { title: 'Ongoing', value: 'ongoing' },
        ],
      },
      initialValue: 'fixed',
    }),
    defineField({
      name: 'eventDate',
      title: 'Event Date',
      type: 'datetime',
      description: 'When the event/program takes place',
    }),
    defineField({
      name: 'eventEndDate',
      title: 'Event End Date',
      type: 'datetime',
      description: 'For multi-day events',
    }),

    // Links & Resources
    defineField({
      name: 'link',
      title: 'Application/Registration Link',
      type: 'url',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'sourceLink',
      title: 'Source Link',
      type: 'url',
      description: 'Original announcement or official page',
    }),
    defineField({
      name: 'image',
      title: 'Cover Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),

    // Eligibility
    defineField({
      name: 'eligibility',
      title: 'Eligibility',
      type: 'text',
      rows: 2,
      description: 'Who can apply? E.g., "Pakistani students enrolled in university"',
    }),
    defineField({
      name: 'isInternational',
      title: 'International Opportunity',
      type: 'boolean',
      description: 'Is this an international opportunity open to Pakistanis?',
      initialValue: false,
    }),

    // Prizes/Benefits (for hackathons, scholarships)
    defineField({
      name: 'prizes',
      title: 'Prizes/Benefits',
      type: 'text',
      rows: 2,
      description: 'What participants can win or receive',
    }),

    // Organization
    defineField({
      name: 'organizer',
      title: 'Organizer',
      type: 'string',
      description: 'Company, university, or organization hosting this',
    }),

    // Editorial
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      description: 'Show in featured section on homepage',
      initialValue: false,
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          { title: 'Draft', value: 'draft' },
          { title: 'Published', value: 'published' },
          { title: 'Archived', value: 'archived' },
        ],
      },
      initialValue: 'draft',
    }),
  ],

  // Preview configuration
  preview: {
    select: {
      title: 'title',
      category: 'category',
      deadline: 'deadline',
      media: 'image',
    },
    prepare({ title, category, deadline, media }) {
      const deadlineStr = deadline
        ? new Date(deadline).toLocaleDateString()
        : 'No deadline'
      return {
        title,
        subtitle: `${category} • ${deadlineStr}`,
        media,
      }
    },
  },

  // Default ordering
  orderings: [
    {
      title: 'Deadline (Upcoming First)',
      name: 'deadlineAsc',
      by: [{ field: 'deadline', direction: 'asc' }],
    },
    {
      title: 'Recently Added',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
})
