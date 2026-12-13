import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import QRCode from 'qrcode';
import { X, Download, Share2, Award, Sparkles, User, Calendar, ShieldCheck, ExternalLink, Cloud, LogIn } from 'lucide-react';
import { Link } from 'react-router-dom';
import { exportPDF } from '../../utils/downloadHelper';
import { getCourseProgress, getOrIssueCertificate, updateCertificateStudentName } from '../../utils/courseProgress';
import { issueOrFetchCloudCertificate, saveCloudCourseProgress, updateCloudCertificateName } from '../../utils/cloudSync';
import { useAuth } from '../../contexts/AuthContext';
import type { CourseInfo, IssuedCertificateRecord } from '../../types/curriculum';
import { showToast } from '../ui/ToastProvider';

export default function CertificateModal({
  isOpen,
  onClose,
  courseInfo,
  studentName: defaultStudentName,
  scorePercentage = 95,
}: {
  isOpen: boolean;
  onClose: () => void;
  courseInfo?: CourseInfo;
  studentName?: string;
  scorePercentage?: number;
}) {
  const { user, authReady, signInWithGoogle } = useAuth();
  const resolvedDefaultName = defaultStudentName || user?.displayName || 'Verdara Scholar';

  const courseId = courseInfo?.slug || courseInfo?.id || 'verdara-course';
  const courseTitle = courseInfo?.title || 'Verdara Academy Mastery Course';
  const category = courseInfo?.category || courseInfo?.hobby || 'Professional Development';
  const level = courseInfo?.level || 'Sprout';
  const icon = courseInfo?.icon || '🎓';

  const localRecord = useMemo(() => {
    if (!isOpen) return null;
    return getOrIssueCertificate({
      courseId,
      courseTitle,
      category,
      level,
      icon,
      studentName: resolvedDefaultName,
      scorePercentage,
    });
  }, [isOpen, courseId, courseTitle, category, level, icon, resolvedDefaultName, scorePercentage]);

  const [activeRecord, setActiveRecord] = useState<IssuedCertificateRecord | null>(localRecord);
  const [isCloudPublished, setIsCloudPublished] = useState(false);
  const [studentName, setStudentName] = useState(resolvedDefaultName);
  const [isEditingName, setIsEditingName] = useState(false);
  const [copied, setCopied] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    setActiveRecord(localRecord);
    if (localRecord?.studentName) {
      setStudentName(localRecord.studentName);
    }
  }, [localRecord]);

  // Publish / fetch official cloud-verifiable certificate when authenticated
  useEffect(() => {
    if (!isOpen || !localRecord || !authReady || !user?.emailVerified) {
      setIsCloudPublished(false);
      return;
    }

    let active = true;
    const publish = async () => {
      try {
        const localProgress = getCourseProgress(courseId);
        await saveCloudCourseProgress(user.uid, localProgress);
        const cloudRecord = await issueOrFetchCloudCertificate(user.uid, {
          ...localRecord,
          studentName: user.displayName || localRecord.studentName,
        });
        if (active) {
          setActiveRecord(cloudRecord);
          setStudentName(cloudRecord.studentName);
          setIsCloudPublished(true);
        }
      } catch (err) {
        console.error('Could not publish certificate to cloud registry:', err);
      }
    };

    publish();
    return () => {
      active = false;
    };
  }, [isOpen, localRecord, authReady, user?.uid, user?.emailVerified, user?.displayName, courseId]);

  const certId = activeRecord?.certId || 'VD-CERT-PENDING';
  const verifyPath = `/verify/${certId}`;
  const verifyUrl =
    typeof window !== 'undefined' ? `${window.location.origin}${verifyPath}` : `https://verdara.academy${verifyPath}`;

  useEffect(() => {
    if (!isOpen || !activeRecord) return;
    let active = true;
    QRCode.toDataURL(verifyUrl, {
      width: 120,
      margin: 1,
      color: { dark: '#1B4332', light: '#FFFFFF' },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch((err) => {
        console.error('QR generation error:', err);
      });
    return () => {
      active = false;
    };
  }, [isOpen, activeRecord, verifyUrl]);

  if (!isOpen || !activeRecord) return null;

  const completionDate = new Date(activeRecord.issuedAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const handleFinishNameEdit = () => {
    setIsEditingName(false);
    updateCertificateStudentName(certId, studentName);
    if (isCloudPublished && user?.emailVerified) {
      updateCloudCertificateName(certId, studentName).catch((err) => {
        console.error('Failed to update cloud certificate name:', err);
      });
    }
  };

  const handleDownloadPDF = () => {
    exportPDF('certificate-document', `${courseTitle.replace(/[^a-zA-Z0-9]/g, '_')}_Certificate`);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText?.(verifyUrl);
    setCopied(true);
    showToast('Verification link copied to clipboard.', 'success');
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-pine/70 backdrop-blur-sm overflow-y-auto font-nunito">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white rounded-2xl shadow-2xl border border-linden/80 max-w-4xl w-full p-4 sm:p-6 overflow-hidden relative my-8"
        >
          {/* Header Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-linden/60">
            <div className="flex items-center gap-2">
              <span className="p-2 bg-wheat/30 rounded-xl text-moss">
                <Award size={20} />
              </span>
              <div>
                <h3 className="font-bold text-pine text-base sm:text-lg leading-tight">
                  Official Certificate of Completion
                </h3>
                <p className="text-xs text-pine/70 font-semibold flex items-center gap-1.5">
                  {isCloudPublished ? (
                    <span className="text-moss inline-flex items-center gap-1">
                      <Cloud size={12} /> Published to Verdara Cloud Registry (Globally Verifiable)
                    </span>
                  ) : (
                    <span>Verified Verdara Academy Credential</span>
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadPDF}
                className="bg-moss hover:bg-pine text-white px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer"
              >
                <Download size={14} /> Download PDF
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="bg-parchment hover:bg-linden/50 text-pine px-3 py-1.5 rounded-xl font-bold text-xs border border-linden flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Share2 size={14} /> {copied ? 'Copied!' : 'Share'}
              </button>

              <Link
                to={verifyPath}
                onClick={onClose}
                className="bg-parchment hover:bg-linden/50 text-pine px-3 py-1.5 rounded-xl font-bold text-xs border border-linden hidden sm:inline-flex items-center gap-1 transition-all"
              >
                <ExternalLink size={13} /> Verify
              </Link>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate modal"
                className="p-1.5 text-pine/60 hover:text-pine hover:bg-parchment rounded-xl transition-all cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Name Customization + Cloud Publish Prompt */}
          <div className="bg-parchment/80 p-3 rounded-xl border border-linden/70 mb-5 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <User size={15} className="text-moss" />
              <span className="font-bold text-pine">Recipient Name:</span>
              {isEditingName ? (
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  onBlur={handleFinishNameEdit}
                  onKeyDown={(e) => e.key === 'Enter' && handleFinishNameEdit()}
                  autoFocus
                  className="bg-white border border-moss rounded-md px-2 py-0.5 font-bold text-pine outline-hidden"
                />
              ) : (
                <button
                  type="button"
                  className="font-bold text-pine underline decoration-dashed decoration-moss cursor-pointer"
                  onClick={() => setIsEditingName(true)}
                >
                  {studentName} (click to edit)
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              {!user && (
                <button
                  type="button"
                  onClick={signInWithGoogle}
                  className="bg-pine hover:bg-moss text-white px-2.5 py-1 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <LogIn size={12} /> Sign in to Publish Globally
                </button>
              )}
              <div className="text-pine/70 font-semibold text-[11px] flex items-center gap-1">
                <ShieldCheck size={13} className="text-moss" /> Assessment Score:{' '}
                <strong className="text-moss font-bold">{activeRecord.scorePercentage}% Pass</strong>
              </div>
            </div>
          </div>

          {/* PRINTABLE CERTIFICATE DOCUMENT */}
          <div
            id="certificate-document"
            className="bg-[#FFFDF9] border-8 border-double border-[#1B4332] rounded-xl p-6 sm:p-10 relative overflow-hidden text-pine shadow-inner"
            style={{
              backgroundImage: 'radial-gradient(#52B788 0.5px, transparent 0.5px)',
              backgroundSize: '24px 24px',
              backgroundColor: '#FFFDF9',
            }}
          >
            <div className="absolute top-2 left-2 w-12 h-12 border-t-2 border-l-2 border-[#E9C46A]" />
            <div className="absolute top-2 right-2 w-12 h-12 border-t-2 border-r-2 border-[#E9C46A]" />
            <div className="absolute bottom-2 left-2 w-12 h-12 border-b-2 border-l-2 border-[#E9C46A]" />
            <div className="absolute bottom-2 right-2 w-12 h-12 border-b-2 border-r-2 border-[#E9C46A]" />

            <div className="flex flex-col items-center text-center space-y-4 relative z-10">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl">🌱</span>
                <span className="font-bold tracking-widest text-xs uppercase text-[#1B4332]">
                  Verdara Academy • Global Learning Registry
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl text-[#1B4332] font-bold uppercase tracking-wider border-b-2 border-[#E9C46A] pb-2 px-6">
                Certificate of Completion
              </h1>

              <p className="text-xs sm:text-sm text-[#264653] font-medium italic mt-2">
                This is to certify that
              </p>

              <div className="my-1">
                <span className="font-caveat text-4xl sm:text-5xl font-bold text-[#1B4332] border-b border-[#52B788] px-8 py-1 inline-block">
                  {studentName || 'Verdara Scholar'}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#264653] max-w-lg leading-relaxed font-medium">
                has successfully mastered all curriculum requirements, passed comprehensive module assessments, and demonstrated operational proficiency in
              </p>

              <div className="my-3 p-4 bg-white/90 border-2 border-[#1B4332]/20 rounded-2xl shadow-xs max-w-xl w-full flex flex-col items-center">
                <div className="relative mb-2">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#1B4332] to-[#52B788] flex items-center justify-center text-3xl shadow-md border-2 border-[#E9C46A]">
                    {icon}
                  </div>
                  <div className="absolute -bottom-1.5 -right-1 bg-[#E9C46A] text-[#1B4332] font-extrabold text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider shadow-xs border border-white">
                    {level}
                  </div>
                </div>

                <h2 className="font-bold text-xl sm:text-2xl text-[#1B4332] mb-1">{courseTitle}</h2>
                <p className="text-xs font-semibold text-[#52B788] uppercase tracking-wide">
                  Domain: {category}
                </p>
              </div>

              <div className="grid grid-cols-3 items-end w-full max-w-2xl pt-6 border-t border-linden/80 text-center text-xs">
                <div className="text-left space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-12 bg-white p-1 rounded border border-pine/30 shadow-2xs flex items-center justify-center shrink-0">
                      {qrDataUrl ? (
                        <img
                          src={qrDataUrl}
                          alt={`QR Code for ${certId}`}
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <span className="text-[9px] font-mono text-pine/60">QR</span>
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-1 text-[11px] font-bold text-[#1B4332]">
                        <Calendar size={11} className="text-[#52B788]" /> {completionDate}
                      </div>
                      <div className="text-[9px] font-mono text-pine/80 font-bold">ID: {certId}</div>
                      <div className="text-[8px] text-moss font-bold uppercase tracking-wider">
                        🔒 Scan to Verify
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-[#E9C46A]/20 border-2 border-[#E9C46A] flex flex-col items-center justify-center text-[#1B4332] font-extrabold text-[9px] uppercase tracking-tighter p-1 shadow-2xs">
                    <Sparkles size={14} className="text-[#1B4332] mb-0.5" />
                    <span>VERIFIED</span>
                    <span className="text-[7px]">MASTERY</span>
                  </div>
                </div>

                <div className="text-right space-y-1">
                  <div className="font-caveat text-xl font-bold text-[#1B4332] border-b border-pine/40 pb-0.5 inline-block px-2">
                    Verdara Board
                  </div>
                  <div className="text-[10px] font-bold text-pine/80 uppercase tracking-wider">
                    Academic Director
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={onClose}
              className="bg-parchment hover:bg-linden/60 text-pine font-bold text-xs px-6 py-2 rounded-xl border border-linden transition-all cursor-pointer"
            >
              Close Window
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
