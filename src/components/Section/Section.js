function Section({title, children, className = ""}) {
  return (
    <section className={`section ${className}`}>
      <h2 className='section-title text-center'>{title}</h2>
      <div className='section-content'>{children}</div>
    </section>
  )
}

export default Section;