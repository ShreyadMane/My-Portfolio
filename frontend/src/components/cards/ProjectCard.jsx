function ProjectCard({ project }) {
  return (
    <article className="project-card group card overflow-hidden rounded-[2rem]">
      <figure className="relative h-56 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
        <img src={project.image} alt={project.title} className="project-card-image h-full w-full object-cover" />
      </figure>
      <div className="card-body gap-5">
        <div>
          <h3 className="card-title text-2xl">{project.title}</h3>
          <p className="mt-2 leading-7 text-base-content/70">{project.description}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span key={tech} className="badge badge-outline badge-lg">
              {tech}
            </span>
          ))}
        </div>

        <div className="card-actions justify-start">
          <a href={project.liveLink} className="btn btn-primary rounded-full" target="_blank" rel="noreferrer">
            Live Demo
          </a>
          <a href={project.githubLink} className="btn btn-outline rounded-full" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
