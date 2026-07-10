"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Send, CheckCircle } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { apiClient } from "@/lib/api"

export default function ContactSupport() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    query: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const result = await apiClient.submitContact(formData);

      if (result.success) {
        setIsSubmitted(true);
        setFormData({ name: '', email: '', query: '' });
      } else {
        setError(result.message || 'Failed to submit your message. Please try again.');
      }
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="border-b border-border">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Image src="/Logo Light Narrow.svg" alt="HackerRank" width={32} height={32} className="h-8" />
                <span className="text-xl font-bold text-foreground">Campus Crew</span>
              </div>
              <Link href="/">
                <Button variant="outline">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Success Message */}
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h1 className="text-4xl font-bold text-foreground mb-4">Message Sent!</h1>
              <p className="text-xl text-muted-foreground mb-8">
                Thank you for reaching out. We&apos;ll get back to you soon!
              </p>
            </div>
            <div className="space-x-4">
              <Button onClick={() => setIsSubmitted(false)}>
                Send Another Message
              </Button>
              <Link href="/">
                <Button variant="outline">
                  Back to Home
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Image src="/Logo Light Narrow.svg" alt="HackerRank" width={32} height={32} className="h-8" />
              <span className="text-xl font-bold text-foreground">Campus Crew</span>
            </div>
            <Link href="/">
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Contact Us</h1>
            <p className="text-xl text-muted-foreground">
              Get in touch with us for any questions or support.
            </p>
          </div>

          <div className="flex justify-center">
            <div className="w-full max-w-xl">
              {/* Contact Form */}
              <Card className="p-8">
                <h2 className="text-2xl font-semibold text-foreground mb-6">Send us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="mt-2"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="mt-2"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <Label htmlFor="query">Message *</Label>
                    <Textarea
                      id="query"
                      name="query"
                      value={formData.query}
                      onChange={handleInputChange}
                      required
                      className="mt-2 min-h-[120px]"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>

                  {error && (
                    <div className="text-red-500 text-sm bg-red-50 p-3 rounded-md">
                      {error}
                    </div>
                  )}

                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </Card>

              {/* Contact Information - Commented out but preserved */}
              <div className="space-y-8 mt-8">
                {/* <div>
                  <h2 className="text-2xl font-semibold text-foreground mb-6">Get in Touch</h2>
                  <p className="text-muted-foreground mb-6">
                    Have questions about the recruitment process or need support? 
                    Reach out to us through the channels below.
                  </p>
                </div> */}

                <div className="space-y-6">
                  {/* <div className="flex items-start space-x-4">
                    <div className="p-3 bg-blue-500/10 rounded-full">
                      <Mail className="h-6 w-6 text-blue-500" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Email Us</h3>
                      <p className="text-muted-foreground mb-2">
                        For general inquiries and support
                      </p>
                      <a 
                        href="mailto:hrccsrm@gmail.com" 
                        className="text-primary hover:underline text-lg font-medium"
                      >
                        hrccsrm@gmail.com
                      </a>
                    </div>
                  </div> */}

                  {/* <div className="flex items-start space-x-4">
                    <div className="p-3 bg-green-500/10 rounded-full">
                      <Phone className="h-6 w-6 text-green-500" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Call Us</h3>
                      <p className="text-muted-foreground mb-2">
                        Available during business hours
                      </p>
                      <a 
                        href="tel:+91-9910948788" 
                        className="text-primary hover:underline text-lg font-medium"
                      >
                        +91-9910948788
                      </a>
                    </div>
                  </div> */}

                  {/* <div className="flex items-start space-x-4">
                    <div className="p-3 bg-purple-500/10 rounded-full">
                      <MapPin className="h-6 w-6 text-purple-500" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Visit Us</h3>
                      <p className="text-muted-foreground mb-2">
                        SRM Institute of Science and Technology
                      </p>
                      <p className="text-muted-foreground">
                        Kattankulathur, Chennai, Tamil Nadu 603203
                      </p>
                    </div>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
