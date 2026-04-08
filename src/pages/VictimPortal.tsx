import React, { useState } from 'react';
import { Shield, Upload, Phone, MessageCircle, AlertTriangle, FileText, Camera, Mic, X, CheckCircle, Image, Video, Music } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

const VictimPortal = () => {
  const { user } = useAuth();
  const [activeStep, setActiveStep] = useState(1);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formData, setFormData] = useState({
    victimType: '',
    description: '',
    evidence: uploadedFiles,
    contactInfo: '',
    urgency: '',
    consentGiven: false,
    fullName: '',
    email: '',
    phone: '',
    preferredContact: 'Email',
    incidentDate: '',
    contentLocations: ''
  });

  const steps = [
    { number: 1, title: 'Report Type', description: 'Select the type of abuse' },
    { number: 2, title: 'Evidence', description: 'Upload supporting evidence' },
    { number: 3, title: 'Details', description: 'Provide incident details' },
    { number: 4, title: 'Contact', description: 'Contact information' },
    { number: 5, title: 'Review', description: 'Review and submit' }
  ];

  const abuseTypes = [
    { id: 'revenge', name: 'Revenge Deepfake', icon: '💔', color: 'red', description: 'Non-consensual intimate deepfakes' },
    { id: 'harassment', name: 'Online Harassment', icon: '😤', color: 'orange', description: 'Targeted harassment using fake content' },
    { id: 'identity', name: 'Identity Theft', icon: '🕵️', color: 'purple', description: 'Impersonation for fraud or deception' },
    { id: 'bullying', name: 'Cyberbullying', icon: '😢', color: 'pink', description: 'Bullying using manipulated content' },
    { id: 'scam', name: 'Financial Scam', icon: '💰', color: 'violet', description: 'Deepfakes used for financial fraud' },
    { id: 'other', name: 'Other Abuse', icon: '⚠️', color: 'gray', description: 'Other forms of deepfake abuse' }
  ];

  const emergencyContacts = [
    { name: 'Crisis Hotline', number: '1-800-CRISIS', available: '24/7' },
    { name: 'Legal Aid', number: '1-800-LEGAL', available: 'Mon-Fri 9AM-6PM' },
    { name: 'Cyber Crime Unit', number: '1-800-CYBER', available: '24/7' }
  ];

  const handleFileUpload = (files) => {
    const newFiles = Array.from(files).map(file => ({
      id: Date.now() + Math.random(),
      file: file,
      name: file.name,
      size: file.size,
      type: file.type,
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : null
    }));
    
    setUploadedFiles(prev => [...prev, ...newFiles]);
    setFormData(prev => ({...prev, evidence: [...prev.evidence, ...newFiles]}));
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files);
    }
  };

  const removeFile = (fileId) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== fileId));
    setFormData(prev => ({
      ...prev, 
      evidence: prev.evidence.filter(f => f.id !== fileId)
    }));
  };

  const getFileIcon = (fileType) => {
    if (fileType.startsWith('image/')) return <Image className="h-6 w-6" />;
    if (fileType.startsWith('video/')) return <Video className="h-6 w-6" />;
    if (fileType.startsWith('audio/')) return <Music className="h-6 w-6" />;
    return <FileText className="h-6 w-6" />;
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleSubmitReport = async () => {
    if (!formData.consentGiven) {
      alert('Please provide consent to submit your report.');
      return;
    }

    if (!formData.fullName || !formData.email) {
      alert('Please provide your name and email address.');
      return;
    }

    setIsSubmitting(true);

    try {
      const reportId = `VR-${Date.now().toString().slice(-6)}`;
      const timestamp = new Date().toISOString();

      const reportData = {
        user_id: user?.id || null,
        user_name: formData.fullName,
        user_email: formData.email,
        user_phone: formData.phone || null,
        abuse_type: abuseTypes.find(t => t.id === formData.victimType)?.name || 'Not specified',
        description: formData.description || null,
        urgency_level: formData.urgency || 'Medium',
        incident_date: formData.incidentDate || null,
        content_locations: formData.contentLocations || null,
        evidence_count: uploadedFiles.length,
        preferred_contact: formData.preferredContact,
        consent_given: formData.consentGiven,
        report_id: reportId,
        status: 'pending'
      };

      const { error: dbError } = await supabase
        .from('victim_reports')
        .insert([reportData]);

      if (dbError) {
        console.error('Database error:', dbError);
        throw new Error('Failed to save report to database');
      }

      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-victim-report-notification`;
      const headers = {
        'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
      };

      const notificationResponse = await fetch(apiUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          userName: formData.fullName,
          userEmail: formData.email,
          abuseType: reportData.abuse_type,
          urgencyLevel: formData.urgency || 'Medium',
          reportId: reportId,
          evidenceCount: uploadedFiles.length,
          timestamp: timestamp
        })
      });

      if (!notificationResponse.ok) {
        console.error('Notification failed, but report was saved');
      }

      setSubmitSuccess(true);

      setTimeout(() => {
        setFormData({
          victimType: '',
          description: '',
          evidence: [],
          contactInfo: '',
          urgency: '',
          consentGiven: false,
          fullName: '',
          email: '',
          phone: '',
          preferredContact: 'Email',
          incidentDate: '',
          contentLocations: ''
        });
        setUploadedFiles([]);
        setActiveStep(1);
        setSubmitSuccess(false);
      }, 5000);

    } catch (error) {
      console.error('Error submitting report:', error);
      alert('There was an error submitting your report. Please try again or contact support directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="bg-gradient-to-r from-red-600 to-rose-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent mb-4">
            Victim Support Portal
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Safe space to report deepfake abuse and get immediate support. Your privacy and safety are our priority.
          </p>
        </div>

        {/* Success Message */}
        {submitSuccess && (
          <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl p-6 text-white mb-8 animate-fade-in">
            <div className="flex items-center justify-center">
              <CheckCircle className="h-8 w-8 mr-4" />
              <div className="text-center">
                <h3 className="text-xl font-bold">Report Submitted Successfully</h3>
                <p className="text-green-100 mt-1">
                  Your report has been received and our support team has been notified. You will be contacted within 24 hours.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Emergency Banner */}
        <div className="bg-gradient-to-r from-red-600 to-rose-600 rounded-2xl p-6 text-white mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <AlertTriangle className="h-8 w-8 mr-4" />
              <div>
                <h3 className="text-xl font-bold">Need Immediate Help?</h3>
                <p className="text-red-100">If you're in immediate danger, contact emergency services</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="bg-white/20 px-4 py-2 rounded-lg hover:bg-white/30 transition-colors">
                Call 911
              </button>
              <button className="bg-white/20 px-4 py-2 rounded-lg hover:bg-white/30 transition-colors">
                Crisis Chat
              </button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Report Form */}
          <div className="lg:col-span-3">
            {/* Progress Steps */}
            <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
              <div className="flex items-center justify-between mb-6">
                {steps.map((step) => (
                  <div key={step.number} className="flex items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      step.number <= activeStep 
                        ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white' 
                        : 'bg-gray-200 text-gray-600'
                    }`}>
                      {step.number}
                    </div>
                    {step.number < steps.length && (
                      <div className={`w-12 h-1 ${
                        step.number < activeStep ? 'bg-red-500' : 'bg-gray-200'
                      }`}></div>
                    )}
                  </div>
                ))}
              </div>
              <div className="text-center">
                <h3 className="text-lg font-bold text-gray-800">{steps[activeStep - 1].title}</h3>
                <p className="text-gray-600">{steps[activeStep - 1].description}</p>
              </div>
            </div>

            {/* Form Content */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              {activeStep === 1 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">What type of abuse are you experiencing?</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {abuseTypes.map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setFormData({...formData, victimType: type.id})}
                        className={`p-6 rounded-xl border-2 transition-all hover:scale-105 text-left ${
                          formData.victimType === type.id
                            ? `border-${type.color}-500 bg-${type.color}-50`
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center mb-3">
                          <span className="text-2xl mr-3">{type.icon}</span>
                          <h3 className="font-bold text-gray-800">{type.name}</h3>
                        </div>
                        <p className="text-gray-600 text-sm">{type.description}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeStep === 2 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">Upload Evidence</h2>
                  <div className="space-y-6">
                    <div 
                      className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                        dragActive ? 'border-red-400 bg-red-50' : 'border-gray-300 hover:border-red-400'
                      }`}
                      onDragEnter={handleDrag}
                      onDragLeave={handleDrag}
                      onDragOver={handleDrag}
                      onDrop={handleDrop}
                    >
                      <input
                        type="file"
                        multiple
                        accept="image/*,video/*,audio/*,.pdf,.doc,.docx"
                        onChange={(e) => handleFileUpload(e.target.files)}
                        className="hidden"
                        id="evidence-upload"
                      />
                      <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-lg font-semibold text-gray-700 mb-2">Upload Evidence Files</p>
                      <p className="text-gray-500 mb-4">
                        Drag and drop files here or click to browse
                        <br />
                        <span className="text-sm">Supports: Images, Videos, Audio, Documents (Max 10MB each)</span>
                      </p>
                      <label 
                        htmlFor="evidence-upload"
                        className="inline-block px-6 py-3 bg-gradient-to-r from-red-600 to-rose-600 text-white rounded-xl hover:scale-105 transition-transform cursor-pointer"
                      >
                        Select Files
                      </label>
                    </div>
                    
                    {/* Uploaded Files Display */}
                    {uploadedFiles.length > 0 && (
                      <div className="space-y-3">
                        <h3 className="font-semibold text-gray-800">Uploaded Evidence ({uploadedFiles.length} files)</h3>
                        <div className="grid gap-3">
                          {uploadedFiles.map((file) => (
                            <div key={file.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border">
                              <div className="flex items-center space-x-4">
                                <div className="p-2 bg-red-100 rounded-lg text-red-600">
                                  {getFileIcon(file.type)}
                                </div>
                                <div className="flex-1">
                                  <p className="font-semibold text-gray-800 truncate max-w-xs">{file.name}</p>
                                  <p className="text-sm text-gray-500">{formatFileSize(file.size)}</p>
                                </div>
                                {file.preview && (
                                  <img 
                                    src={file.preview} 
                                    alt="Preview" 
                                    className="w-12 h-12 object-cover rounded-lg"
                                  />
                                )}
                              </div>
                              <button
                                onClick={() => removeFile(file.id)}
                                className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-gray-50 rounded-xl p-4 text-center">
                        <Camera className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Screenshots</p>
                        <p className="text-xs text-gray-500 mt-1">JPG, PNG, GIF</p>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-4 text-center">
                        <FileText className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Documents</p>
                        <p className="text-xs text-gray-500 mt-1">PDF, DOC, DOCX</p>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-4 text-center">
                        <Mic className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Audio Files</p>
                        <p className="text-xs text-gray-500 mt-1">MP3, WAV, M4A</p>
                      </div>
                    </div>
                    
                    {/* Evidence Guidelines */}
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                      <h4 className="font-semibold text-blue-800 mb-2">Evidence Collection Tips:</h4>
                      <ul className="text-sm text-blue-700 space-y-1">
                        <li>• Take screenshots of the fake content and its location</li>
                        <li>• Save original URLs and timestamps</li>
                        <li>• Include any communications from the perpetrator</li>
                        <li>• Document the impact on your life or reputation</li>
                        <li>• Keep original files if you have them</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {activeStep === 3 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">Incident Details</h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Describe what happened
                      </label>
                      <textarea
                        rows={6}
                        placeholder="Please provide as much detail as possible about the incident..."
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Urgency Level
                      </label>
                      <div className="grid grid-cols-3 gap-4">
                        {['Low', 'Medium', 'High'].map((level) => (
                          <button
                            key={level}
                            onClick={() => setFormData({...formData, urgency: level})}
                            className={`p-4 rounded-xl border-2 transition-all ${
                              formData.urgency === level
                                ? 'border-red-500 bg-red-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <p className="font-semibold">{level}</p>
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        When did this incident occur?
                      </label>
                      <input
                        type="date"
                        value={formData.incidentDate}
                        onChange={(e) => setFormData({...formData, incidentDate: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Where was the fake content found? (URLs, platforms)
                      </label>
                      <textarea
                        rows={3}
                        value={formData.contentLocations}
                        onChange={(e) => setFormData({...formData, contentLocations: e.target.value})}
                        placeholder="List all websites, social media platforms, or locations where you found the fake content..."
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              )}
              
              {activeStep === 4 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h2>
                  <div className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Preferred Contact Method
                        </label>
                        <select
                          value={formData.preferredContact}
                          onChange={(e) => setFormData({...formData, preferredContact: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        >
                          <option>Email</option>
                          <option>Phone</option>
                          <option>Secure Message</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                      <div className="flex items-center mb-2">
                        <AlertTriangle className="h-5 w-5 text-yellow-600 mr-2" />
                        <h4 className="font-semibold text-yellow-800">Privacy Notice</h4>
                      </div>
                      <p className="text-sm text-yellow-700">
                        Your contact information will be kept confidential and only used by our support team 
                        and legal advisors. We follow strict privacy protocols to protect victim identities.
                      </p>
                    </div>
                  </div>
                </div>
              )}
              
              {activeStep === 5 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">Review & Submit</h2>
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-xl p-6">
                      <h3 className="font-bold text-gray-800 mb-4">Report Summary</h3>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Abuse Type:</p>
                          <p className="font-semibold">{abuseTypes.find(t => t.id === formData.victimType)?.name || 'Not selected'}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Urgency Level:</p>
                          <p className="font-semibold">{formData.urgency || 'Not specified'}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Evidence Files:</p>
                          <p className="font-semibold">{uploadedFiles.length} files uploaded</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Report ID:</p>
                          <p className="font-semibold">VR-{Date.now().toString().slice(-6)}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <label className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          checked={formData.consentGiven}
                          onChange={(e) => setFormData({...formData, consentGiven: e.target.checked})}
                          className="w-5 h-5 text-red-600 rounded focus:ring-red-500"
                        />
                        <span className="text-gray-700">
                          I consent to DeepShield processing my report and evidence for investigation and legal support purposes.
                        </span>
                      </label>
                      
                      <label className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          className="w-5 h-5 text-red-600 rounded focus:ring-red-500"
                        />
                        <span className="text-gray-700">
                          I understand that this report may be shared with law enforcement if necessary.
                        </span>
                      </label>
                    </div>
                    
                    <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                      <div className="flex items-center mb-2">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                        <h4 className="font-semibold text-green-800">What happens next?</h4>
                      </div>
                      <ul className="text-sm text-green-700 space-y-1">
                        <li>• Your report will be reviewed within 24 hours</li>
                        <li>• You'll receive a confirmation email with your case number</li>
                        <li>• Our legal team will assess your situation</li>
                        <li>• You'll be contacted with next steps and support options</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8">
                <button
                  onClick={() => setActiveStep(Math.max(1, activeStep - 1))}
                  disabled={activeStep === 1 || isSubmitting}
                  className="px-6 py-3 bg-gray-200 text-gray-600 rounded-xl hover:bg-gray-300 transition-colors disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  onClick={() => {
                    if (activeStep === 5) {
                      handleSubmitReport();
                    } else {
                      setActiveStep(Math.min(5, activeStep + 1));
                    }
                  }}
                  disabled={(activeStep === 5 && !formData.consentGiven) || isSubmitting}
                  className="px-6 py-3 bg-gradient-to-r from-red-600 to-rose-600 text-white rounded-xl hover:scale-105 transition-transform disabled:opacity-50 disabled:scale-100"
                >
                  {isSubmitting ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Submitting...
                    </div>
                  ) : activeStep === 5 ? 'Submit Report' : 'Next Step'}
                </button>
              </div>
            </div>
          </div>

          {/* Support Resources */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Emergency Contacts</h3>
              <div className="space-y-3">
                {emergencyContacts.map((contact, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-semibold text-gray-800">{contact.name}</p>
                      <p className="text-sm text-gray-500">{contact.available}</p>
                    </div>
                    <button className="p-2 bg-gradient-to-r from-red-600 to-rose-600 text-white rounded-lg hover:scale-105 transition-transform">
                      <Phone className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-6 text-white">
              <h3 className="text-xl font-bold mb-4">Immediate Support</h3>
              <p className="mb-4 text-blue-100">
                Need to talk to someone right now? Our crisis counselors are available 24/7.
              </p>
              <button className="w-full py-3 bg-white/20 rounded-xl hover:bg-white/30 transition-colors flex items-center justify-center">
                <MessageCircle className="h-5 w-5 mr-2" />
                Start Crisis Chat
              </button>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Your Rights</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                  Right to remove fake content
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-pink-500 rounded-full mr-3"></div>
                  Legal action against perpetrators
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                  Privacy protection measures
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-violet-500 rounded-full mr-3"></div>
                  Support and counseling services
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VictimPortal;