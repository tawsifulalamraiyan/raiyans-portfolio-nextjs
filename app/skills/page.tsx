"use client";
import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  Database,
  Server,
  Globe,
  Terminal,
  Smartphone,
  Cloud,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const Skills = () => {
  const skillCategories = [
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Frontend Development",
      color: "from-purple-500 to-pink-500",
      skills: [
        { name: "React", level: 95 },
        { name: "Next.js", level: 90 },
        { name: "TypeScript", level: 85 },
        { name: "Tailwind CSS", level: 95 },
        { name: "HTML/CSS", level: 98 },
        { name: "JavaScript", level: 90 },
      ],
    },
    {
      icon: <Server className="w-6 h-6" />,
      title: "Backend Development",
      color: "from-blue-500 to-cyan-500",
      skills: [
        { name: "Node.js", level: 99 },
        { name: "Bun", level: 95 },
        { name: "Hono", level: 90 },
        { name: "Elysia", level: 95 },
        { name: "Express", level: 88 },
        { name: "Python", level: 75 },
        { name: "REST API", level: 92 },
        { name: "GraphQL", level: 70 },
        { name: "WebSocket", level: 80 },
      ],
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: "Database & Tools",
      color: "from-green-500 to-emerald-500",
      skills: [
        { name: "MongoDB", level: 90 },
        { name: "PostgreSQL", level: 85 },
        { name: "MySQL", level: 82 },
        { name: "Prisma", level: 88 },
        { name: "Firebase", level: 85 },
        { name: "Redis", level: 75 },
      ],
    },
    {
      icon: <Terminal className="w-6 h-6" />,
      title: "DevOps & Tools",
      color: "from-orange-500 to-red-500",
      skills: [
        { name: "Git & GitHub", level: 95 },
        { name: "Docker", level: 80 },
        { name: "AWS", level: 70 },
        { name: "Vercel", level: 95 },
        { name: "CI/CD", level: 75 },
        { name: "Linux", level: 78 },
      ],
    },
  ];

  const otherSkills = [
    { icon: <Code2 className="w-5 h-5" />, name: "Problem Solving" },
    { icon: <Palette className="w-5 h-5" />, name: "UI/UX Design" },
    { icon: <Smartphone className="w-5 h-5" />, name: "Responsive Design" },
    { icon: <Cloud className="w-5 h-5" />, name: "Cloud Services" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const getProgressColor = (level: number) => {
    if (level >= 90) return "bg-green-500";
    if (level >= 75) return "bg-blue-500";
    if (level >= 60) return "bg-yellow-500";
    return "bg-orange-500";
  };

  return (
    <section
      id="skills"
      className="min-h-screen bg-white dark:bg-neutral-950 px-6 md:px-10 lg:px-20 py-20"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
        className="max-w-6xl mx-auto"
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            My Skills
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mb-4" />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and expertise
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
        >
          {skillCategories.map((category, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className={`p-2 rounded-lg bg-gradient-to-br ${category.color} bg-opacity-10`}
                    >
                      <div className="text-gray-900 dark:text-white">
                        {category.icon}
                      </div>
                    </div>
                    <CardTitle className="text-xl">{category.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: skillIndex * 0.1 }}
                    >
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">
                            {skill.name}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="relative h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                          <motion.div
                            className={`h-full ${getProgressColor(
                              skill.level
                            )} rounded-full`}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 1,
                              delay: skillIndex * 0.1,
                            }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Other Skills */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Additional Skills</CardTitle>
              <CardDescription>
                Other areas of expertise and competencies
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {otherSkills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <Card className="text-center hover:shadow-md transition-shadow">
                      <CardContent className="pt-6 pb-6">
                        <div className="flex flex-col items-center gap-2">
                          <div className="p-3 rounded-full bg-gradient-to-br from-purple-500/10 to-blue-500/10 dark:from-purple-500/20 dark:to-blue-500/20">
                            <div className="text-purple-500 dark:text-purple-400">
                              {skill.icon}
                            </div>
                          </div>
                          <span className="text-sm font-medium">
                            {skill.name}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Skill Summary */}
        <motion.div
          variants={itemVariants}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-4xl font-bold text-purple-500 mb-2">3+</div>
              <p className="text-sm text-muted-foreground">Years Experience</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-4xl font-bold text-blue-500 mb-2">50+</div>
              <p className="text-sm text-muted-foreground">Projects Done</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-4xl font-bold text-green-500 mb-2">20+</div>
              <p className="text-sm text-muted-foreground">Technologies</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-4xl font-bold text-orange-500 mb-2">
                100%
              </div>
              <p className="text-sm text-muted-foreground">
                Client Satisfaction
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;
