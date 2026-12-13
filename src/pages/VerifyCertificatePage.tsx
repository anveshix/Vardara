import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Award, Calendar, CheckCircle2, ShieldAlert, ShieldCheck, ArrowLeft, Loader2, Cloud } from 'lucide-react';
import { getCertificateById } from '../utils/courseProgress';
import { verifyCloudCertificate } from '../utils/cloudSync';
import type { IssuedCertificateRecord } from '../types/curriculum';

export default function VerifyCertificatePage() {
  const { certId } = useParams<{ certId: string }>();
  const [loading, setLoading] = useState(true);
  const [certificate, setCertificate] = useState<IssuedCertificateRecord | null>(null);
  const [source, setSource] = useState<'cloud' | 'local' | null>(null);

  useEffect(() => {
    if (!certId) {
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);

    verifyCloudCertificate(certId)
      .then((cloudCert) => {
        if (!active) return;
        if (cloudCert) {
          setCertificate(cloudCert);
          setSource('cloud');
        } else {
          const localCert = getCertificateById(certId);
          setCertificate(localCert);
          setSource(localCert ? 'local' : null);
        }
      })
      .catch(() => {
        if (!active) return;
        const localCert = getCertificateById(certId);
        setCertificate(localCert);
        setSource(localCert ? 'local' : null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [certId]);

  const formattedDate = certificate
    ? new Date(certificate.issuedAt).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : '';

  return (
    <div className="min-h-[75vh] bg-parchment/50 py-10 px-4 font-nunito flex items-center justify-center">
      <div className="max-w-xl w-full bg-white rounded-2xl border border-linden shadow-md p-6 sm:p-8 space-y-5">
        <div className="flex items-center justify-between border-b border-linden/70 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-moss/15 text-moss">
              <Award size={22} />
            </span>
            <div>
              <h1 className="font-bold text-pine text-lg leading-tight">
                Verdara Credential Verification
              </h1>
              <p className="text-xs text-pine/70 font-semibold">
                Official Certificate Registry Lookup
              </p>
            </div>
          </div>
          <Link
            to="/soft-skills"
            className="text-xs font-bold text-moss hover:text-pine inline-flex items-center gap-1"
          >
            <ArrowLeft size={14} /> Catalog
          </Link>
        </div>

        {loading ? (
          <div className="py-10 flex flex-col items-center justify-center gap-2 text-pine/70">
            <Loader2 size={26} className="animate-spin text-moss" />
            <span className="text-xs font-bold">Querying Verdara Credential Registry...</span>
          </div>
        ) : certificate ? (
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900">
              <ShieldCheck size={22} className="text-emerald-700 shrink-0" />
              <div>
                <div className="text-sm font-extrabold flex items-center gap-1.5">
                  <span>Verified Credential</span>
                  {source === 'cloud' && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase bg-emerald-700 text-white px-2 py-0.5 rounded-full">
                      <Cloud size={10} /> Cloud Registry
                    </span>
                  )}
                </div>
                <div className="text-xs font-medium text-emerald-800">
                  {source === 'cloud'
                    ? 'This certificate ID is cryptographically confirmed in the global Verdara Firestore registry.'
                    : 'This certificate ID matches an issued completion record stored on this device.'}
                </div>
              </div>
            </div>

            <div className="bg-parchment/60 border border-linden rounded-xl p-4 space-y-3 text-xs sm:text-sm">
              <div className="flex items-center gap-3 pb-3 border-b border-linden/70">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-pine to-moss flex items-center justify-center text-2xl shrink-0">
                  {certificate.icon}
                </div>
                <div>
                  <div className="font-extrabold text-pine text-base">{certificate.courseTitle}</div>
                  <div className="text-xs font-bold text-moss uppercase tracking-wider">
                    {certificate.category} • {certificate.level}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <div className="text-[10px] font-extrabold uppercase text-pine/60">Recipient</div>
                  <div className="font-bold text-pine">{certificate.studentName}</div>
                </div>
                <div>
                  <div className="text-[10px] font-extrabold uppercase text-pine/60">Assessment Score</div>
                  <div className="font-bold text-moss flex items-center gap-1">
                    <CheckCircle2 size={14} /> {certificate.scorePercentage}% Pass
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-extrabold uppercase text-pine/60">Credential ID</div>
                  <div className="font-mono font-bold text-pine text-xs">{certificate.certId}</div>
                </div>
                <div>
                  <div className="text-[10px] font-extrabold uppercase text-pine/60">Date Issued</div>
                  <div className="font-bold text-pine flex items-center gap-1">
                    <Calendar size={13} className="text-moss" /> {formattedDate}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4 text-center py-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
              <ShieldAlert size={28} />
            </div>
            <h2 className="font-bold text-pine text-lg">Credential Record Not Found</h2>
            <p className="text-xs sm:text-sm text-pine/75 leading-relaxed max-w-md mx-auto">
              No certificate matching{' '}
              <span className="font-mono font-bold text-pine">{certId || 'unknown'}</span> was found in the Verdara registry. Complete a course assessment while signed in to publish a globally verifiable credential.
            </p>
            <div className="pt-2">
              <Link
                to="/soft-skills"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-moss hover:bg-pine text-white text-xs font-bold transition-colors"
              >
                Explore Verdara Courses
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
