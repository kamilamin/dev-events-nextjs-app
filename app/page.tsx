import EventCard from '@/components/EventCard';
import ExploreBtn from '@/components/ExploreBtn'
import { events } from '@/lib/constants';
import React from 'react'


const page = () => {
  return (
    <section>
      <h1 className='text-center'>
        The Hub for Every Developer <br /> Event You Can&apos;t Miss
      </h1>
      <p className='text-center mt-5'>
        Hackathons, Meetups, and Conferences, All in one place
      </p>
      <ExploreBtn />
      <div className='mt-20 space-y-7'>
        <h3>Feature Events</h3>

        <ul className='events list-none'>
          {events.map((event) => (
            <li key={event.slug}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default page