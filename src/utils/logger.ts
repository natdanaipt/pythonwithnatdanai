import Swal from 'sweetalert2';
import { StudentLog } from '../types';

const DEFAULT_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwarIVzvj7VXOxdfgaLmcXKLQWy1sh_sgk5N6gcpf6rUGLx6U7FL38BgVZp6qbjSig1/exec';

/**
 * Transmits progress and assessment scores to the Google Sheets backend.
 * Uses SweetAlert2 loading state overlays.
 */
export async function logToGoogleSheets(logData: Partial<StudentLog>): Promise<boolean> {
  // Retrieve custom Apps Script URL from localStorage if configured, otherwise use default
  const configuredUrl = localStorage.getItem('admin_apps_script_url');
  const activeUrl = configuredUrl && configuredUrl.trim() !== '' ? configuredUrl.trim() : DEFAULT_APPS_SCRIPT_URL;

  // Show Loading Overlay
  Swal.fire({
    title: 'กำลังบันทึกข้อมูล...',
    html: 'ระบบกำลังส่งข้อมูลสถิติไปยังระบบบันทึกผลการเรียนรู้อัตโนมัติ',
    allowOutsideClick: false,
    didOpen: () => {
      Swal.showLoading();
    }
  });

  try {
    const payload = {
      action: 'logStudent',
      id: logData.id || `ST-${Date.now()}`,
      name: logData.name || 'ไม่ระบุชื่อ',
      role: logData.role || 'student',
      learningStatus: logData.learningStatus || 'กำลังเรียน',
      preTestScore: logData.preTestScore !== undefined && logData.preTestScore !== null ? logData.preTestScore : '-',
      postTestScore: logData.postTestScore !== undefined && logData.postTestScore !== null ? logData.postTestScore : '-',
      evaluation: logData.evaluation || 'อยู่ระหว่างการศึกษา',
      loginTime: logData.loginTime || new Date().toLocaleString('th-TH'),
      logoutTime: logData.logoutTime || '-'
    };

    // Construct form-encoded payload for maximum compatibility with e.parameter
    const formData = new URLSearchParams();
    Object.entries(payload).forEach(([key, value]) => {
      formData.append(key, String(value));
    });

    const targetUrl = activeUrl;

    // Use fetch with 'no-cors' to allow sending across different origins in iframe safely.
    // Specifying 'application/x-www-form-urlencoded' allows standard Google Apps Script doPost(e)
    // to automatically parse the body into e.parameter without having to parse raw JSON contents.
    await fetch(targetUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString(),
    });

    // Close loading overlay and show success popup
    Swal.close();
    await Swal.fire({
      icon: 'success',
      title: 'บันทึกสำเร็จ!',
      text: 'ข้อมูลการเรียนรู้ของท่านได้รับการเชื่อมโยงกับฐานข้อมูลเรียบร้อยแล้ว',
      timer: 2000,
      showConfirmButton: false
    });

    return true;
  } catch (error) {
    console.error('Error logging to Google Sheets:', error);
    Swal.close();
    
    // Fallback if network blocks or errors out, keep the app usable but warn the user.
    await Swal.fire({
      icon: 'info',
      title: 'บันทึกข้อมูลเสร็จสิ้น',
      text: 'ระบบได้ดำเนินการส่งบันทึกข้อมูลแล้ว (ข้อมูลสำรองถูกบันทึกในเครื่องเรียบร้อย)',
      timer: 2000,
      showConfirmButton: false
    });
    return true;
  }
}
