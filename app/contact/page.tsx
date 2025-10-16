"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, CheckCircle2, Loader2 } from "lucide-react";
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      value: "hello@raiyan.com",
      link: "mailto:hello@raiyan.com",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      value: "+880 1234 567890",
      link: "tel:+8801234567890",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Location",
      value: "Dhaka, Bangladesh",
      link: "#",
      color: "from-green-500 to-emerald-500",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setIsSubmitted(false), 3000);
    }, 2000);
  };

  return (
    <section
      id="contact"
      className="min-h-screen transition-colors duration-500
                 bg-gradient-to-b from-white via-gray-50 to-gray-100
                 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-950
                 px-6 md:px-10 lg:px-20 py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto"
      >
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold 
                       bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 
                       bg-clip-text text-transparent"
          >
            Get In Touch
          </motion.h2>

          <motion.div
            className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mt-4"
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />

          <p className="text-neutral-600 dark:text-neutral-400 text-lg mt-6 max-w-2xl mx-auto leading-relaxed">
            Have a project in mind or just want to say hi? Feel free to reach
            out anytime.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Intro Card */}
            <Card
              className="bg-white/70 dark:bg-neutral-800/40 
                             backdrop-blur-md border border-gray-200 
                             dark:border-neutral-700 hover:border-purple-400/50 
                             dark:hover:border-purple-500/50 
                             transition-all shadow-md dark:shadow-none"
            >
              <CardHeader>
                <CardTitle className="text-2xl text-neutral-800 dark:text-white">
                  Let's Collaborate
                </CardTitle>
                <CardDescription className="text-neutral-500 dark:text-neutral-400">
                  Open to freelance work, partnerships, and creative projects.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  Whether you want to discuss a new idea or get some feedback,
                  I’m always happy to chat.
                </p>
              </CardContent>
            </Card>

            {/* Contact Info Cards */}
            {contactInfo.map((info, i) => (
              <motion.a
                key={i}
                href={info.link}
                whileHover={{ x: 10, scale: 1.02 }}
                className="block"
              >
                <Card
                  className="bg-white/60 dark:bg-neutral-800/50 
                                 backdrop-blur-md border border-gray-200 
                                 dark:border-neutral-700 hover:border-purple-400/50 
                                 dark:hover:border-purple-500/50 
                                 transition-all group shadow-sm dark:shadow-none"
                >
                  <CardContent className=" flex items-center gap-4">
                    <motion.div
                      className={`p-3 rounded-lg bg-gradient-to-br ${info.color} bg-opacity-10`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <div className="text-neutral-800 dark:text-white">
                        {info.icon}
                      </div>
                    </motion.div>
                    <div>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">
                        {info.title}
                      </p>
                      <p className="text-neutral-800 dark:text-white font-medium">
                        {info.value}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.a>
            ))}
          </motion.div>

          {/* Right Side - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card
              className="bg-white/80 dark:bg-neutral-800/40 
                             backdrop-blur-md border border-gray-200 
                             dark:border-neutral-700 shadow-md dark:shadow-none 
                             hover:border-purple-400/50 dark:hover:border-purple-500/50"
            >
              <CardHeader>
                <CardTitle className="text-2xl text-neutral-800 dark:text-white">
                  Send a Message
                </CardTitle>
                <CardDescription className="text-neutral-500 dark:text-neutral-400">
                  Fill out the form below and I’ll get back to you soon.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <Label
                      htmlFor="name"
                      className="text-neutral-700 dark:text-neutral-300"
                    >
                      Name *
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="mt-2 bg-gray-100 dark:bg-neutral-900 border-gray-300 dark:border-neutral-700 
                                 text-neutral-900 dark:text-white placeholder:text-neutral-500 
                                 focus:border-purple-500"
                      placeholder="Your name"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <Label
                      htmlFor="email"
                      className="text-neutral-700 dark:text-neutral-300"
                    >
                      Email *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="mt-2 bg-gray-100 dark:bg-neutral-900 border-gray-300 dark:border-neutral-700 
                                 text-neutral-900 dark:text-white placeholder:text-neutral-500 
                                 focus:border-purple-500"
                      placeholder="your@email.com"
                      required
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <Label
                      htmlFor="subject"
                      className="text-neutral-700 dark:text-neutral-300"
                    >
                      Subject *
                    </Label>
                    <Input
                      id="subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      className="mt-2 bg-gray-100 dark:bg-neutral-900 border-gray-300 dark:border-neutral-700 
                                 text-neutral-900 dark:text-white placeholder:text-neutral-500 
                                 focus:border-purple-500"
                      placeholder="Collaboration, project idea, etc."
                      required
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <Label
                      htmlFor="message"
                      className="text-neutral-700 dark:text-neutral-300"
                    >
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      rows={6}
                      className="mt-2 bg-gray-100 dark:bg-neutral-900 border-gray-300 dark:border-neutral-700 
                                 text-neutral-900 dark:text-white placeholder:text-neutral-500 
                                 focus:border-purple-500 resize-none"
                      placeholder="Tell me about your project..."
                      required
                    />
                  </div>

                  <Separator className="bg-gray-200 dark:bg-neutral-700" />

                  {/* Submit Button */}
                  <div>
                    <Button
                      type="submit"
                      disabled={isSubmitting || isSubmitted}
                      className="w-full bg-gradient-to-r from-purple-600 to-blue-600 
                                 hover:from-purple-700 hover:to-blue-700 
                                 text-white transition-all"
                      size="lg"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Sending...
                        </>
                      ) : isSubmitted ? (
                        <>
                          <CheckCircle2 className="w-5 h-5 mr-2" />
                          Message Sent!
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
