export const SUPPORT_EMAIL = 'info@neleredikkat.com';

type Contact = {name:string;email:string;topic:string;message:string;website:string};

export async function sendContact(payload:Contact):Promise<string> {
  try {
    const res = await fetch('https://forms.neleredikkat.com/', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify(payload),
      signal:AbortSignal.timeout(15000)
    });
    const data=await res.json().catch(()=>({}));
    if(res.ok && data?.ok===true) return '';
    if(data?.error==='rate') return 'Kısa sürede çok fazla deneme yapıldı. Lütfen bir saat sonra tekrar dene.';
    if(data?.error==='validation') return 'Lütfen bilgilerini kontrol et. Mesajın en az 10 karakter olmalı.';
  } catch {
    return 'Bağlantı kurulamadı. Tekrar deneyebilir veya aşağıdaki adrese yazabilirsin.';
  }
  return 'Gönderimi doğrulayamadık. Lütfen tekrar dene ya da doğrudan e-posta gönder.';
}
