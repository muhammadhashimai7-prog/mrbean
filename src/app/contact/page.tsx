import React from 'react'

const page = () => {
  return (
    <div><figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/done.jfif" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        “Mr. Bean is one of the most internationally recognized comedy characters ever.

If you’d like, I can tell you about:

Rowan Atkinson’s life

Fun facts about Mr. Bean

Why the show has so few episodes

Best Mr. Bean episodes or scenes.”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        DR Bean
      </div>
<div className="text-slate-700 dark:text-slate-500">
        Bean (1997)

Mr. Bean’s Holiday (2007)
      </div>
    </figcaption>
  </div>
</figure></div>
  )
}

export default page