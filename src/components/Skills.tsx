import { skillLevelLabels, skillLevelOrder, type SkillLevel } from '@/data/skills';
import skillCategories from '@/data/skills';

function levelBarWidth(level: SkillLevel): string {
  const idx = skillLevelOrder.indexOf(level);
  const widths = ['25%', '50%', '75%', '100%'];
  return widths[idx] ?? '25%';
}

function levelColor(level: SkillLevel): string {
  switch (level) {
    case 'learning':
      return 'bg-amber-400';
    case 'familiar':
      return 'bg-red-400';
    case 'intermediate':
      return 'bg-accent';
    case 'advanced':
      return 'bg-red-600';
    default:
      return 'bg-red-300';
  }
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-white/10 bg-black/20 backdrop-blur-sm py-16 sm:py-20 lg:py-24"
    >
      <div className="container-content">
        <p className="section-label mb-3">Skills</p>
        <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Tools, tech, and what I'm learning.
        </h2>
        <p className="mt-4 max-w-2xl text-base text-gray-400">
          An honest breakdown of where I am with each skill. No inflated
          proficiency — just where I'm actively learning and what I'm
          comfortable with.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="rounded-xl border border-white/10 bg-black/30 backdrop-blur-sm p-6 sm:p-7"
            >
              <h3 className="text-lg font-semibold text-white">
                {category.title}
              </h3>

              <ul className="mt-5 space-y-4">
                {category.skills.map((skill) => (
                  <li key={skill.name}>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-white">
                        {skill.name}
                      </span>
                      <span className="text-xs font-medium text-gray-400">
                        {skillLevelLabels[skill.level]}
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${levelColor(skill.level)}`}
                        style={{ width: levelBarWidth(skill.level) }}
                        role="progressbar"
                        aria-valuenow={skillLevelOrder.indexOf(skill.level) + 1}
                        aria-valuemin={1}
                        aria-valuemax={4}
                        aria-label={`${skill.name} proficiency: ${skillLevelLabels[skill.level]}`}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4 rounded-xl border border-white/10 bg-black/30 backdrop-blur-sm px-5 py-4">
          <span className="text-xs font-medium text-gray-400">Legend:</span>
          {skillLevelOrder.map((level) => (
            <span
              key={level}
              className="inline-flex items-center gap-1.5 text-xs text-gray-400"
            >
              <span
                className={`inline-block h-2 w-2 rounded-full ${levelColor(level)}`}
              />
              {skillLevelLabels[level]}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
