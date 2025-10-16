"use client";
import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  Rocket,
  Zap,
  Database,
  Globe,
  Terminal,
  Server,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const About = () => {
  const skills = [
    {
      icon: <Code2 className="w-7 h-7" />,
      title: "Full-Stack Development",
      description: "Building robust web applications with modern technologies.",
    },
    {
      icon: <Palette className="w-7 h-7" />,
      title: "UI/UX Design",
      description: "Creating beautiful and intuitive user interfaces.",
    },
    {
      icon: <Rocket className="w-7 h-7" />,
      title: "Performance",
      description: "Optimizing applications for speed and scalability.",
    },
    {
      icon: <Zap className="w-7 h-7" />,
      title: "Innovation",
      description: "Always learning cutting-edge technologies.",
    },
  ];

  const technologies = {
    frontend: [
      { name: "React", level: "Expert" },
      { name: "Next.js", level: "Expert" },
      { name: "TypeScript", level: "Advanced" },
      { name: "Tailwind CSS", level: "Expert" },
      { name: "Framer Motion", level: "Advanced" },
      { name: "Redux", level: "Advanced" },
    ],
    backend: [
      { name: "Node.js", level: "Expert" },
      { name: "Express", level: "Expert" },
      { name: "Python", level: "Advanced" },
      { name: "REST API", level: "Expert" },
      { name: "GraphQL", level: "Intermediate" },
      { name: "WebSocket", level: "Advanced" },
    ],
    database: [
      { name: "MongoDB", level: "Expert" },
      { name: "PostgreSQL", level: "Advanced" },
      { name: "MySQL", level: "Advanced" },
      { name: "Supabase", level: "Advanced" },
      { name: "Prisma", level: "Advanced" },
      { name: "Firebase", level: "Advanced" },
    ],
    tools: [
      { name: "Git", level: "Expert" },
      { name: "Docker", level: "Advanced" },
      { name: "AWS", level: "Intermediate" },
      { name: "Vercel", level: "Expert" },
      { name: "VS Code", level: "Expert" },
      { name: "Postman", level: "Expert" },
    ],
  };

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

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Expert":
        return "border-green-500 text-green-600 dark:text-green-400";
      case "Advanced":
        return "border-blue-500 text-blue-600 dark:text-blue-400";
      case "Intermediate":
        return "border-yellow-500 text-yellow-600 dark:text-yellow-400";
      default:
        return "border-gray-500 text-gray-600 dark:text-gray-400";
    }
  };

  const categoryIcons = {
    frontend: <Globe className="w-4 h-4" />,
    backend: <Server className="w-4 h-4" />,
    database: <Database className="w-4 h-4" />,
    tools: <Terminal className="w-4 h-4" />,
  };

  return (
    <section
      id="about"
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
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto" />
        </motion.div>

        {/* Main Content */}
        <motion.div variants={itemVariants} className="mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Hello, I'm Raiyan</CardTitle>
              <CardDescription>
                Full-Stack Developer & Creative Problem Solver
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-base text-muted-foreground leading-relaxed">
                I'm a passionate full-stack developer with a love for creating
                beautiful and functional web experiences. With expertise in
                modern web technologies, I transform ideas into reality through
                clean code and elegant design.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                My journey in web development is driven by curiosity and the
                desire to build solutions that make a difference. I'm always
                excited to take on new challenges and collaborate on innovative
                projects.
              </p>
              <div className="flex flex-wrap gap-2 pt-4">
                <Badge variant="secondary">3+ Years Experience</Badge>
                <Badge variant="secondary">50+ Projects Completed</Badge>
                <Badge variant="secondary">Available for Hire</Badge>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Skills Grid */}
        <motion.div variants={itemVariants} className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            What I Do
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="text-purple-500 dark:text-purple-400 mb-2">
                      {skill.icon}
                    </div>
                    <CardTitle className="text-lg">{skill.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm">
                      {skill.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;
