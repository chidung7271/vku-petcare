import React, { useState, useEffect } from 'react';
import { 
  Pet, 
  HealthRecord, 
  HealthRecordType,
  WeightRecord, 
  PetPhoto, 
  Reminder, 
  ReminderType,
  ReminderPriority,
  RepeatFrequency,
  LostPetReport, 
  CommunityPost, 
  PostComment,
  PetSpecies,
  PetGender,
  UserProfile 
} from './types';
import { storage } from './services/storage';
import { Header } from './components/Header';
import { BottomNav, MainTab } from './components/BottomNav';
import { Toast, ToastMessage } from './components/Toast';
import { OnboardingModal } from './components/OnboardingModal';
import { AddPetModal, AddWeightModal, AddPhotoModal, GrowthMilestoneInput } from './components/QuickActionModals';
import { AuthModal } from './components/AuthModal';
import { apiClient } from './services/apiClient';
import { notificationService } from './services/notificationService';

// Views
import { HomeView } from './views/HomeView';
import { PetsView } from './views/PetsView';
import { HealthView } from './views/HealthView';
import { EmergencyView } from './views/EmergencyView';
import { LocationsView } from './views/LocationsView';
import { AIAssistantView } from './views/AIAssistantView';
import { LostPetView } from './views/LostPetView';
import { KnowledgeView } from './views/KnowledgeView';
import { VideoView } from './views/VideoView';
import { CommunityView } from './views/CommunityView';
import { RemindersView } from './views/RemindersView';
import { SettingsView } from './views/SettingsView';

import { Download, Sparkles, X } from 'lucide-react';
import './styles/base.css';

const TAB_TITLES: Record<MainTab, string> = {
  home: 'Healthy Pets • Happy Lives',
  pets: 'Hồ Sơ Thú Cưng',
  health: 'Sổ Sức Khỏe & Tiêm Chủng',
  emergency: 'Cẩm Nang Sơ Cứu Khẩn Cấp',
  locations: 'Bệnh Viện & Phòng Khám',
  ai: 'Trợ Lý AI Thú Cưng',
  lost_pet: 'Tìm Thú Cưng Thất Lạc',
  reminders: 'Lịch Hẹn & Nhắc Nhở',
  knowledge: 'Kho Kiến Thức',
  videos: 'Video Hướng Dẫn',
  community: 'Cộng Đồng & Blog',
  settings: 'Cài Đặt & Hồ Sơ'
};

export const App: React.FC = () => {
  // 1. Core State & Navigation History
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [tabHistory, setTabHistory] = useState<MainTab[]>(['home']);
  const [pets, setPets] = useState<Pet[]>([]);
  const [activePetId, setActivePetId] = useState<string>('');
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>([]);
  const [weightRecords, setWeightRecords] = useState<WeightRecord[]>([]);
  const [photos, setPhotos] = useState<PetPhoto[]>([]);
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [lostPets, setLostPets] = useState<LostPetReport[]>([]);
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [user, setUser] = useState<UserProfile>(storage.getUser());
  const [theme, setTheme] = useState<'light' | 'dark'>(storage.getTheme());
  const [isOnboarded, setIsOnboarded] = useState<boolean>(true);

  // 2. Modals, Auth & Emergency
  const [emergencyQuery, setEmergencyQuery] = useState<string>('');
  const [isAddPetModalOpen, setIsAddPetModalOpen] = useState(false);
  const [isAddWeightModalOpen, setIsAddWeightModalOpen] = useState(false);
  const [isAddPhotoModalOpen, setIsAddPhotoModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(() => {
    const token = localStorage.getItem('petcare_access_token');
    const guestSession = sessionStorage.getItem('petcare_guest_session');
    // Nếu chưa có token đăng nhập và chưa từng chọn tiếp tục với tư cách Khách trong phiên này -> MỞ ĐĂNG NHẬP / ĐĂNG KÝ ĐẦU TIÊN
    return !token && guestSession !== 'true';
  });
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');
  const [authModalHint, setAuthModalHint] = useState<string>('');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // 3. PWA Install Prompt
  const [installPrompt, setInstallPrompt] = useState<any>(null);
  const [showPwaBanner, setShowPwaBanner] = useState(false);

  // Load initial data
  useEffect(() => {
    const loadedPets = storage.getPets();
    const currentActiveId = storage.getActivePetId();
    const validPetIds = new Set(loadedPets.map(p => p.id));
    setPets(loadedPets);
    setActivePetId(currentActiveId);
    setHealthRecords(storage.getHealthRecords());
    setWeightRecords(storage.getWeightRecords(currentActiveId));
    setPhotos(storage.getPhotos(currentActiveId));
    
    // Only keep reminders that actually belong to the existing pets
    const allReminders = storage.getReminders();
    const validReminders = allReminders.filter(r => validPetIds.has(r.petId));
    setReminders(validReminders);
    storage.saveReminders(validReminders);

    setLostPets(storage.getLostPets());
    setPosts(storage.getPosts());

    // Kiểm tra phiên đăng nhập: Nếu đã có token hoặc đã chọn Guest trong phiên này thì mới áp dụng onboarding
    const hasToken = !!localStorage.getItem('petcare_access_token');
    const hasGuestSession = sessionStorage.getItem('petcare_guest_session') === 'true';
    if (hasToken || hasGuestSession) {
      setIsOnboarded(storage.isOnboarded());
    } else {
      // Phiên đầu tiên: Ưu tiên mở giao diện Đăng nhập / Đăng ký trước
      setIsAuthModalOpen(true);
      setIsOnboarded(true);
    }

    // Apply saved theme
    document.documentElement.setAttribute('data-theme', theme);

    // Listen for PWA install prompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e);
      setShowPwaBanner(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const loadPetGrowthFromBackend = async (petId: string) => {
    if (!petId || !/^[0-9a-fA-F]{24}$/.test(petId)) return;
    try {
      const [wRes, pRes] = await Promise.allSettled([
        apiClient.getWeightRecords(petId),
        apiClient.getGrowthPhotos(petId),
      ]);

      if (wRes.status === 'fulfilled' && wRes.value) {
        const rawW = Array.isArray((wRes.value as any).data)
          ? (wRes.value as any).data
          : Array.isArray(wRes.value)
          ? wRes.value
          : [];
        const backendWeights: WeightRecord[] = rawW.map((item: any) => ({
          id: (item._id || item.id || '').toString(),
          petId: (item.petId?._id || item.petId || petId).toString(),
          date: (item.recordedAt || item.date || item.createdAt || '').split('T')[0],
          weight: Number(item.weight),
          note: item.note || item.notes || '',
        }));
        if (backendWeights.length > 0) {
          setWeightRecords(backendWeights);
          const raw = localStorage.getItem('petcare_weight_records');
          let allWeights: WeightRecord[] = raw ? JSON.parse(raw) : [];
          allWeights = allWeights.filter(w => w.petId !== petId).concat(backendWeights);
          localStorage.setItem('petcare_weight_records', JSON.stringify(allWeights));
        }
      }

      if (pRes.status === 'fulfilled' && pRes.value) {
        const rawP = Array.isArray((pRes.value as any).data)
          ? (pRes.value as any).data
          : Array.isArray(pRes.value)
          ? pRes.value
          : [];
        const backendPhotos: PetPhoto[] = rawP.map((item: any) => ({
          id: (item._id || item.id || '').toString(),
          petId: (item.petId?._id || item.petId || petId).toString(),
          date: (item.takenAt || item.date || item.createdAt || '').split('T')[0],
          photoUrl: item.photoUrl,
          note: item.note || item.caption || '',
          weightAtTime: item.weightAtTime,
        }));
        if (backendPhotos.length > 0) {
          setPhotos(backendPhotos);
          const raw = localStorage.getItem('petcare_photos');
          let allPhotos: PetPhoto[] = raw ? JSON.parse(raw) : [];
          allPhotos = allPhotos.filter(p => p.petId !== petId).concat(backendPhotos);
          localStorage.setItem('petcare_photos', JSON.stringify(allPhotos));
        }
      }
    } catch {
      // offline fallback
    }
  };

  const loadPetHealthRecordsFromBackend = async (petId: string) => {
    if (!petId || !/^[0-9a-fA-F]{24}$/.test(petId)) return;
    try {
      const res = await apiClient.getHealthRecords(petId);
      if (res && Array.isArray(res.data)) {
        const typeMap: Record<string, HealthRecordType> = {
          VACCINE: 'vaccine',
          CHECKUP: 'checkup',
          DEWORMING: 'deworming',
          MEDICATION: 'medication',
          ALLERGY: 'allergy',
          SURGERY: 'surgery',
          LAB_TEST: 'lab',
          OTHER: 'checkup',
        };

        const backendRecords: HealthRecord[] = res.data.map((item: any) => ({
          id: (item._id || item.id).toString(),
          petId: (item.petId?._id || item.petId || petId).toString(),
          type: typeMap[item.type] || (item.type?.toLowerCase() === 'lab_test' ? 'lab' : item.type?.toLowerCase()) as HealthRecordType || 'checkup',
          title: item.title,
          date: item.date,
          vetClinic: item.clinic || item.vetClinic,
          vetDoctor: item.veterinarian || item.vetDoctor,
          diagnosis: item.diagnosis,
          prescription: item.prescription,
          nextDueDate: item.nextFollowUpDate || item.nextDueDate,
          notes: item.notes,
          documentUrl: Array.isArray(item.attachments) && item.attachments.length > 0 ? item.attachments[0] : item.documentUrl,
        }));

        setHealthRecords(prev => {
          const others = prev.filter(r => r.petId !== petId);
          const combined = [...backendRecords, ...others];
          storage.saveHealthRecords(combined);
          return combined;
        });
      }
    } catch {
      // offline fallback
    }
  };

  const loadRemindersFromBackend = async () => {
    try {
      const res = await apiClient.getReminders();
      if (res && Array.isArray(res.data)) {
        const typeMap: Record<string, ReminderType> = {
          VACCINE: 'vaccine',
          MEDICATION: 'medication',
          DEWORMING: 'deworming',
          CHECKUP: 'checkup',
          GROOMING: 'grooming',
          CUSTOM: 'other',
        };

        const backendReminders: Reminder[] = res.data.map((item: any) => {
          const petIdStr = (typeof item.petId === 'object' && item.petId !== null)
            ? (item.petId._id || item.petId.id || '').toString()
            : (item.petId || '').toString();

          return {
            id: (item._id || item.id).toString(),
            petId: petIdStr,
            type: typeMap[item.type] || (item.type?.toLowerCase() as ReminderType) || 'other',
            title: item.title,
            date: item.dueAt || item.date,
            time: item.time || '09:00',
            repeat: (item.recurrence?.toLowerCase() as RepeatFrequency) || 'none',
            priority: (item.priority?.toLowerCase() as ReminderPriority) || 'medium',
            notes: item.description || item.notes,
            isCompleted: item.status === 'COMPLETED',
          };
        });

        if (backendReminders.length > 0) {
          setReminders(backendReminders);
          storage.saveReminders(backendReminders);
        }
      }
    } catch {
      // offline fallback
    }
  };

  const loadCommunityPostsFromBackend = async () => {
    try {
      const res = await apiClient.getCommunityPosts();
      const list = Array.isArray(res) ? res : (res?.data || []);
      if (Array.isArray(list) && list.length > 0) {
        const currentPosts = storage.getPosts();
        const mappedPosts: CommunityPost[] = list.map((p: any) => {
          const postIdStr = (p._id || p.id).toString();
          const existing = currentPosts.find(loc => loc.id === postIdStr);
          return {
            id: postIdStr,
            userId: p.authorId?._id ? p.authorId._id.toString() : (p.authorId || 'unknown'),
            authorName: p.authorId?.name || p.authorName || 'Người dùng',
            authorAvatar: p.authorId?.avatar || p.authorAvatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80',
            title: p.title || '',
            content: p.content || '',
            category: p.category || 'Kinh nghiệm thực tế',
            postType: p.postType || 'article',
            videoUrl: p.videoUrl || undefined,
            youtubeId: p.youtubeId || undefined,
            imageUrl: p.imageUrl || (p.images && p.images[0]) || undefined,
            images: p.images || (p.imageUrl ? [p.imageUrl] : []),
            tags: p.tags || [],
            isVerifiedByDoctor: !!p.isVerifiedByDoctor,
            isPinned: !!p.isPinned,
            likes: typeof p.likeCount === 'number' ? p.likeCount : (p.likes || 0),
            isLiked: p.isLiked !== undefined ? !!p.isLiked : (existing?.isLiked || false),
            commentsCount: typeof p.commentCount === 'number' ? p.commentCount : (p.commentsCount || 0),
            comments: existing?.comments && existing.comments.length > 0 ? existing.comments : [],
            bookmarked: !!p.isBookmarked,
            createdAt: p.createdAt || new Date().toISOString(),
            updatedAt: p.updatedAt
          };
        });
        setPosts(mappedPosts);
        storage.savePosts(mappedPosts);
      }
    } catch (err: any) {
      console.warn('Backend load community posts failed, kept local:', err?.message);
    }
  };

  const loadLostPetsFromBackend = async () => {
    try {
      const res = await apiClient.getLostPets();
      const list = Array.isArray(res) ? res : (res?.data || []);
      if (Array.isArray(list) && list.length > 0) {
        const backendReports: LostPetReport[] = list.map((item: any) => {
          const statusLower = (item.status || 'lost').toString().toLowerCase() as 'lost' | 'found';
          return {
            id: (item._id || item.id).toString(),
            petName: item.petName || 'Thú cưng',
            species: (item.species || 'dog') as PetSpecies,
            breed: item.breed || '',
            color: item.color || '',
            gender: (item.gender || 'male') as PetGender,
            microchip: item.microchip,
            lastSeenDate: item.lastSeenDate || new Date().toISOString().split('T')[0],
            lastSeenLocation: item.lastSeenLocation || 'Không xác định',
            contactPhone: item.contactPhone || '',
            reward: item.reward,
            notes: item.notes || item.description,
            photoUrl: item.photoUrl || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80',
            status: statusLower === 'found' ? 'found' : 'lost',
            createdAt: item.createdAt || new Date().toISOString(),
          };
        });

        setLostPets(backendReports);
        storage.saveLostPets(backendReports);
      }
    } catch (err: any) {
      console.warn('Backend load lost pets failed, kept local:', err?.message);
    }
  };

  // Update records when active pet changes
  useEffect(() => {
    if (activePetId) {
      setWeightRecords(storage.getWeightRecords(activePetId));
      setPhotos(storage.getPhotos(activePetId));
      if (user.isLoggedIn) {
        loadPetGrowthFromBackend(activePetId);
        loadPetHealthRecordsFromBackend(activePetId);
        loadRemindersFromBackend();
      }
    }
    loadCommunityPostsFromBackend();
    loadLostPetsFromBackend();
  }, [activePetId, user.isLoggedIn]);

  // Background Notification Scheduler (Chạy ngầm so sánh thời gian chuẩn Việt Nam GMT+7)
  useEffect(() => {
    const checkScheduledReminders = () => {
      const vnTime = notificationService.getVietnamDateTime();
      const currentDateVN = vnTime.date; // "YYYY-MM-DD"
      const currentTimeVN = vnTime.time; // "HH:mm"

      reminders.forEach((r) => {
        if (r.isCompleted) return;

        // So sánh đúng ngày và đúng giờ theo chuẩn Việt Nam
        if (r.date === currentDateVN && r.time === currentTimeVN) {
          const fireKey = `${r.id}_${currentDateVN}_${currentTimeVN}`;
          if (!notificationService.hasFired(fireKey)) {
            notificationService.markFired(fireKey);

            const pet = pets.find((p) => p.id === r.petId);
            const petName = pet ? pet.name : 'Bé cưng';

            // 1. Bắn thông báo thực tế của thiết bị kèm âm thanh chuông
            notificationService.sendNotification(`⏰ Đến giờ hẹn: ${r.title}`, {
              body: `🐾 ${petName}: ${r.title} lúc ${r.time} (Giờ VN). ${r.notes ? `Ghi chú: ${r.notes}` : ''}`,
              tag: `petcare-rem-${r.id}`,
            });

            // 2. Hiện Toast trên màn hình ứng dụng
            showToast(`🔔 [Đúng giờ VN] ${petName}: ${r.title} (${r.time})`, 'warning');
          }
        }
      });
    };

    checkScheduledReminders();
    const intervalId = setInterval(checkScheduledReminders, 20000);

    return () => clearInterval(intervalId);
  }, [reminders, pets]);

  const showToast = (text: string, type: 'success' | 'warning' | 'info' | 'error' = 'info') => {
    const newToast: ToastMessage = {
      id: 'toast_' + Date.now(),
      type,
      text
    };
    setToasts(prev => [...prev, newToast]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== newToast.id));
    }, 4000);
  };

  const handleDismissToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const handleSelectPet = (id: string) => {
    setActivePetId(id);
    storage.setActivePetId(id);
    const p = pets.find(item => item.id === id);
    if (p) {
      showToast(`Đã chuyển sang hồ sơ của bé ${p.name}`, 'info');
    }
  };

  const handleNavigate = (tab: MainTab) => {
    if (tab !== activeTab) {
      setTabHistory(prev => [...prev, tab]);
      setActiveTab(tab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleGoBack = () => {
    if (tabHistory.length > 1) {
      const nextHistory = [...tabHistory];
      nextHistory.pop();
      const prev = nextHistory[nextHistory.length - 1] || 'home';
      setTabHistory(nextHistory);
      setActiveTab(prev);
    } else {
      setActiveTab('home');
      setTabHistory(['home']);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    storage.setTheme(next);
  };

  const handleOpenAuthModal = (mode: 'login' | 'register' = 'login', hint = '') => {
    setAuthModalMode(mode);
    setAuthModalHint(hint);
    setIsAuthModalOpen(true);
  };

  const handleCloseAuthModal = () => {
    setIsAuthModalOpen(false);
    // Nếu người dùng chưa đăng nhập thì tự động kích hoạt phiên khách
    if (!user.isLoggedIn) {
      sessionStorage.setItem('petcare_guest_session', 'true');
      if (!storage.isOnboarded()) {
        setIsOnboarded(false);
      }
    }
  };

  const handleContinueAsGuest = () => {
    sessionStorage.setItem('petcare_guest_session', 'true');
    setIsAuthModalOpen(false);

    // Chuyển sang người dùng khách (Guest)
    const guestUser: UserProfile = {
      ...storage.getUser(),
      isLoggedIn: false
    };
    setUser(guestUser);
    storage.saveUser(guestUser);

    // Nạp lại danh sách thú cưng mẫu (mock) cho phiên khách nếu chưa có
    const localPets = storage.getPets();
    setPets(localPets);
    if (localPets.length > 0) {
      setActivePetId(localPets[0].id);
      storage.setActivePetId(localPets[0].id);
    }

    // VÀ LÚC NÀY MỚI KÍCH HOẠT ONBOARDING (Chào mừng đến với PetCare / Thêm thú cưng đầu tiên) nếu chưa hoàn thành
    if (!storage.isOnboarded()) {
      setIsOnboarded(false);
    }
    showToast('Đang trải nghiệm phiên bản Khách vãng lai 🐾', 'info');
  };

  const handleAuthSuccess = async (loggedUser: UserProfile) => {
    sessionStorage.setItem('petcare_guest_session', 'true');
    setIsAuthModalOpen(false);
    const verifiedUser: UserProfile = {
      ...loggedUser,
      isLoggedIn: true
    };
    setUser(verifiedUser);
    storage.saveUser(verifiedUser);
    try {
      const res = await apiClient.getPets();
      if (res && Array.isArray(res.data)) {
        const normalizedPets: Pet[] = res.data.map((p: any) => ({
          ...p,
          id: (p.id || p._id).toString(),
        }));
        setPets(normalizedPets);
        storage.savePets(normalizedPets);

        if (normalizedPets.length > 0) {
          const firstPetId = normalizedPets[0].id;
          handleSelectPet(firstPetId);
          storage.setOnboarded(true);
          setIsOnboarded(true);
          await Promise.allSettled([
            loadPetHealthRecordsFromBackend(firstPetId),
            loadRemindersFromBackend(),
            loadPetGrowthFromBackend(firstPetId),
          ]);
        } else {
          setActivePetId('');
          storage.setActivePetId('');
          setReminders([]);
          storage.saveReminders([]);
          // Tài khoản mới chưa có thú cưng -> Kích hoạt thêm thú cưng đầu tiên
          if (!storage.isOnboarded()) {
            setIsOnboarded(false);
          }
        }
      }
    } catch {
      // If error or empty, keep user session and allow adding pets
      if (!storage.isOnboarded()) {
        setIsOnboarded(false);
      }
    }
  };

  const handleLogout = async () => {
    try {
      await apiClient.logout();
    } catch {
      // ignore
    }
    sessionStorage.removeItem('petcare_guest_session');
    const guestUser: UserProfile = {
      id: 'guest',
      name: 'Khách (Guest)',
      email: 'guest@petcare.vn',
      phone: '',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      emergencyContact: '1900 8668',
      emergencyContactName: 'Hotline Cấp cứu Thú Y 24/7',
      isLoggedIn: false
    };
    setUser(guestUser);
    storage.saveUser(guestUser);
    showToast('Đã đăng xuất tài khoản thành công', 'info');
    handleOpenAuthModal('login', 'Vui lòng đăng nhập để tiếp tục sử dụng');
  };

  const handleOpenAddPetWithAuth = () => {
    if (!user.isLoggedIn) {
      handleOpenAuthModal('login', 'Đăng nhập hoặc Đăng ký để lưu hồ sơ thú cưng của bạn nhé!');
    } else {
      setIsAddPetModalOpen(true);
    }
  };

  const handleCompleteOnboarding = async (newPet?: Pet) => {
    storage.setOnboarded(true);
    setIsOnboarded(true);
    if (newPet) {
      if (user.isLoggedIn) {
        try {
          const res = await apiClient.createPet({
            name: newPet.name,
            species: newPet.species,
            breed: newPet.breed,
            gender: newPet.gender,
            birthDate: newPet.birthDate,
            weight: newPet.weight,
            coatColor: newPet.coatColor,
            avatar: newPet.avatar,
            microchip: newPet.microchip,
            isNeutered: newPet.isNeutered,
            allergies: newPet.allergies,
            chronicConditions: newPet.chronicConditions,
            currentMedications: newPet.currentMedications,
            preferredVet: newPet.preferredVet,
          });
          if (res && res.data && (res.data._id || res.data.id)) {
            newPet.id = (res.data._id || res.data.id).toString();
          }
        } catch (err: any) {
          console.warn('Backend create pet during onboarding failed, kept local:', err?.message);
        }
      }
      const updated = [newPet, ...pets];
      setPets(updated);
      storage.savePets(updated);
      handleSelectPet(newPet.id);
      showToast(`Chào mừng bé ${newPet.name} gia nhập PetCare! 🐾`, 'success');
    }
  };

  const [editingPet, setEditingPet] = useState<Pet | null>(null);

  const handleOpenEditPet = (pet: Pet) => {
    setEditingPet(pet);
    setIsAddPetModalOpen(true);
  };

  const handleUpdatePet = async (updated: Pet) => {
    const list = pets.map(p => p.id === updated.id ? updated : p);
    setPets(list);
    storage.savePets(list);
    
    // Sync with backend if logged in
    if (user.isLoggedIn) {
      try {
        await apiClient.updatePet(updated.id, updated);
      } catch {
        // saved locally
      }
    }
    showToast(`Đã cập nhật thông tin bé ${updated.name} thành công!`, 'success');
  };

  const handleDeletePet = async (petId: string) => {
    const petToDelete = pets.find(p => p.id === petId);
    const petName = petToDelete ? petToDelete.name : 'thú cưng';
    if (!window.confirm(`Bạn có chắc chắn muốn xóa hồ sơ bé ${petName}? Dữ liệu sẽ không thể khôi phục.`)) {
      return;
    }

    const filtered = pets.filter(p => p.id !== petId);
    setPets(filtered);
    storage.savePets(filtered);

    if (activePetId === petId) {
      const nextId = filtered.length > 0 ? filtered[0].id : '';
      setActivePetId(nextId);
      storage.setActivePetId(nextId);
    }

    // Delete on backend if logged in
    if (user.isLoggedIn) {
      try {
        await apiClient.deletePet(petId);
      } catch {
        // deleted locally
      }
    }

    showToast(`Đã xóa hồ sơ bé ${petName}`, 'info');
  };

  const handleAddPet = async (newPet: Pet) => {
    const updated = [...pets, newPet];
    setPets(updated);
    storage.savePets(updated);
    handleSelectPet(newPet.id);

    // Sync with backend if logged in
    if (user.isLoggedIn) {
      try {
        await apiClient.createPet(newPet);
      } catch {
        // saved locally
      }
    }

    showToast(`Đã thêm thành công thú cưng ${newPet.name}!`, 'success');
  };

  const handleAddGrowthMilestone = async (milestone: GrowthMilestoneInput) => {
    if (!activePetId) return;

    const recordDate = milestone.date || new Date().toISOString().split('T')[0];

    // 1. If weight provided: update weight records and active pet weight
    if (milestone.weight && milestone.weight > 0) {
      const record: WeightRecord = {
        id: 'w_' + Date.now(),
        petId: activePetId,
        date: recordDate,
        weight: milestone.weight,
        note: milestone.note?.trim() || undefined,
      };
      storage.addWeightRecord(record);
      setWeightRecords(storage.getWeightRecords(activePetId));
      setPets(storage.getPets());
    }

    // 2. If photo provided: update photos timeline
    if (milestone.photoUrl) {
      const photo: PetPhoto = {
        id: 'photo_' + Date.now(),
        petId: activePetId,
        date: recordDate,
        photoUrl: milestone.photoUrl,
        note: milestone.note?.trim() || undefined,
        weightAtTime: milestone.weight,
      };
      storage.addPhoto(photo);
      setPhotos(storage.getPhotos(activePetId));
    }

    // 3. PERSIST TO DATABASE (MongoDB backend via API) if logged in and pet exists in DB
    const isPetMongoId = /^[0-9a-fA-F]{24}$/.test(activePetId);
    if (user.isLoggedIn && isPetMongoId) {
      try {
        await apiClient.addGrowthMilestone(activePetId, {
          weight: milestone.weight,
          photoUrl: milestone.photoUrl,
          date: recordDate,
          note: milestone.note,
        });
        await loadPetGrowthFromBackend(activePetId);
      } catch (err: any) {
        console.warn('Backend DB sync failed, saved locally:', err.message);
      }
    }

    showToast('Đã lưu mốc phát triển thành công vào hồ sơ!', 'success');
  };

  const handleAddWeight = (record: WeightRecord) => {
    handleAddGrowthMilestone({
      weight: record.weight,
      date: record.date,
      note: record.note,
    });
  };

  const handleAddPhoto = (photo: PetPhoto) => {
    handleAddGrowthMilestone({
      photoUrl: photo.photoUrl,
      date: photo.date,
      note: photo.note,
      weight: photo.weightAtTime,
    });
  };

  const handleAddHealthRecord = async (record: HealthRecord) => {
    storage.saveHealthRecord(record);
    setHealthRecords(storage.getHealthRecords());

    // 1. Đồng bộ lên MongoDB Backend nếu người dùng đã đăng nhập và ID thú cưng hợp lệ
    const isPetMongoId = /^[0-9a-fA-F]{24}$/.test(record.petId);
    if (user.isLoggedIn && isPetMongoId) {
      try {
        const typeMap: Record<string, string> = {
          vaccine: 'VACCINE',
          checkup: 'CHECKUP',
          deworming: 'DEWORMING',
          medication: 'MEDICATION',
          allergy: 'ALLERGY',
          surgery: 'SURGERY',
          lab: 'LAB_TEST',
          illness: 'CHECKUP',
          treatment: 'OTHER',
        };

        const res = await apiClient.createHealthRecord(record.petId, {
          type: typeMap[record.type] || 'OTHER',
          title: record.title,
          date: record.date,
          clinic: record.vetClinic,
          veterinarian: record.vetDoctor,
          diagnosis: record.diagnosis,
          prescription: record.prescription,
          notes: record.notes,
          nextFollowUpDate: record.nextDueDate,
          attachments: record.documentUrl ? [record.documentUrl] : [],
        });

        if (res && res.data && (res.data._id || res.data.id)) {
          const realId = (res.data._id || res.data.id).toString();
          const allRecs = storage.getHealthRecords();
          const updated = allRecs.map(r => r.id === record.id ? { ...r, id: realId } : r);
          storage.saveHealthRecords(updated);
          setHealthRecords(updated);
          await loadPetHealthRecordsFromBackend(record.petId);
        }
      } catch (err: any) {
        console.warn('Backend sync for health record failed, kept local:', err?.message);
      }
    }

    // 2. Nếu có ngày hẹn tiếp theo (nextDueDate), tự động tạo lịch nhắc trong hệ thống Reminders & MongoDB!
    if (record.nextDueDate) {
      const reminderTypeMap: Record<string, ReminderType> = {
        vaccine: 'vaccine',
        deworming: 'deworming',
        checkup: 'checkup',
        medication: 'medication',
        surgery: 'checkup',
        lab: 'checkup'
      };
      const autoRem: Reminder = {
        id: 'rem_auto_' + Date.now(),
        petId: record.petId,
        type: reminderTypeMap[record.type] || 'vaccine',
        title: `Tái khám / Mũi tiếp theo: ${record.title}`,
        date: record.nextDueDate,
        time: '09:00',
        repeat: 'none',
        priority: 'high',
        notes: `Tự động tạo từ sổ sức khỏe (${record.vetClinic || 'Phòng khám'})`,
        isCompleted: false
      };
      await handleAddReminder(autoRem);
    }

    showToast(`Đã lưu sổ sức khỏe: ${record.title}`, 'success');
  };

  const handleDeleteHealthRecord = async (id: string) => {
    const rec = healthRecords.find(r => r.id === id);
    storage.deleteHealthRecord(id);
    setHealthRecords(storage.getHealthRecords());

    const isMongoId = /^[0-9a-fA-F]{24}$/.test(id);
    const isPetMongoId = rec?.petId && /^[0-9a-fA-F]{24}$/.test(rec.petId);

    if (user.isLoggedIn && rec && isMongoId && isPetMongoId) {
      try {
        await apiClient.deleteHealthRecord(rec.petId, id);
      } catch (err: any) {
        console.warn('Backend delete health record failed:', err?.message);
      }
    }

    showToast('Đã xóa bản ghi sức khỏe', 'info');
  };

  const handleToggleReminder = async (id: string) => {
    const rem = reminders.find(r => r.id === id);
    storage.toggleReminder(id);
    setReminders(storage.getReminders());

    const isMongoId = /^[0-9a-fA-F]{24}$/.test(id);
    if (user.isLoggedIn && rem && isMongoId) {
      try {
        if (!rem.isCompleted) {
          // Hoàn thành nhắc nhở - backend sẽ tự động tính và sinh kỳ tiếp theo nếu là lịch lặp lại
          await apiClient.completeReminder(id);
        } else {
          await apiClient.updateReminder(id, {
            status: 'PENDING',
          });
        }
        await loadRemindersFromBackend();
      } catch (err: any) {
        console.warn('Backend toggle reminder failed:', err?.message);
      }
    }
  };

  const handleDeleteReminder = async (id: string) => {
    storage.deleteReminder(id);
    setReminders(storage.getReminders());

    const isMongoId = /^[0-9a-fA-F]{24}$/.test(id);
    if (user.isLoggedIn && isMongoId) {
      try {
        await apiClient.deleteReminder(id);
      } catch (err: any) {
        console.warn('Backend delete reminder failed:', err?.message);
      }
    }

    showToast('Đã xóa nhắc nhở', 'info');
  };

  const handleAddReminder = async (reminder: Reminder) => {
    storage.saveReminder(reminder);
    setReminders(storage.getReminders());

    const isPetMongoId = /^[0-9a-fA-F]{24}$/.test(reminder.petId);
    if (user.isLoggedIn && isPetMongoId) {
      try {
        const typeMap: Record<string, string> = {
          vaccine: 'VACCINE',
          medication: 'MEDICATION',
          deworming: 'DEWORMING',
          checkup: 'CHECKUP',
          grooming: 'GROOMING',
          feeding: 'CUSTOM',
          other: 'CUSTOM',
        };

        const res = await apiClient.createReminder({
          petId: reminder.petId,
          type: typeMap[reminder.type] || 'CUSTOM',
          title: reminder.title,
          description: reminder.notes,
          dueAt: reminder.date,
          time: reminder.time || '09:00',
          recurrence: (reminder.repeat || 'none').toUpperCase(),
          priority: (reminder.priority || 'medium').toUpperCase(),
          notificationEnabled: true,
        });

        if (res && res.data && (res.data._id || res.data.id)) {
          const realId = (res.data._id || res.data.id).toString();
          const allRems = storage.getReminders();
          const updated = allRems.map(r => r.id === reminder.id ? { ...r, id: realId } : r);
          storage.saveReminders(updated);
          setReminders(updated);
          await loadRemindersFromBackend();
        }
      } catch (err: any) {
        console.warn('Backend create reminder failed:', err?.message);
      }
    }

    showToast('Đã lưu lịch nhắc hẹn thành công', 'success');
  };

  const handleAddLostPet = async (report: LostPetReport) => {
    // 1. Lưu local trước để phản hồi tức thì
    storage.addLostPet(report);
    setLostPets(storage.getLostPets());

    // 2. Đồng bộ lên MongoDB Backend
    try {
      const res = await apiClient.createLostPet({
        petName: report.petName,
        species: report.species || 'dog',
        breed: report.breed,
        color: report.color,
        gender: report.gender || 'male',
        microchip: report.microchip,
        lastSeenLocation: report.lastSeenLocation,
        lastSeenDate: report.lastSeenDate,
        contactPhone: report.contactPhone,
        reward: report.reward,
        notes: report.notes,
        photoUrl: report.photoUrl,
        status: report.status === 'found' ? 'FOUND' : 'LOST'
      });

      if (res && res.data && (res.data._id || res.data.id)) {
        const realId = (res.data._id || res.data.id).toString();
        const allReports = storage.getLostPets();
        const updated = allReports.map(r => r.id === report.id ? { ...r, id: realId } : r);
        storage.saveLostPets(updated);
        setLostPets(updated);
        await loadLostPetsFromBackend();
      }
    } catch (err: any) {
      console.warn('Backend sync for lost pet failed, kept local:', err?.message);
    }
  };

  const handleDeleteLostPet = async (id: string) => {
    storage.deleteLostPet(id);
    setLostPets(storage.getLostPets());
    showToast('Đã xóa tin báo thành công!', 'info');

    const isMongoId = /^[0-9a-fA-F]{24}$/.test(id);
    if (user.isLoggedIn && isMongoId) {
      try {
        await apiClient.deleteLostPet(id);
      } catch (err: any) {
        console.warn('Backend delete lost pet failed:', err?.message);
      }
    }
  };

  const handleToggleLikePost = async (id: string) => {
    const postBefore = posts.find(p => p.id === id);
    const wasLiked = postBefore ? postBefore.isLiked : false;

    storage.toggleLikePost(id);
    setPosts(storage.getPosts());

    const isMongoId = /^[0-9a-fA-F]{24}$/.test(id);
    if (user.isLoggedIn && isMongoId) {
      try {
        if (!wasLiked) {
          await apiClient.likeCommunityPost(id);
        } else {
          await apiClient.unlikeCommunityPost(id);
        }
      } catch (err: any) {
        console.warn('Backend toggle like failed:', err?.message);
      }
    }
  };

  const handleAddComment = async (id: string, text: string) => {
    storage.addComment(id, text);
    setPosts(storage.getPosts());

    const isMongoId = /^[0-9a-fA-F]{24}$/.test(id);
    if (user.isLoggedIn && isMongoId) {
      try {
        const res = await apiClient.addCommunityComment(id, text);
        const commentData = res?.data || res;
        if (commentData) {
          const newComment: PostComment = {
            id: (commentData._id || commentData.id || 'c_' + Date.now()).toString(),
            author: commentData.authorId?.name || user.name || 'Bạn (Người dùng)',
            avatar: commentData.authorId?.avatar || user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80',
            content: commentData.content || text,
            time: 'Vừa xong',
          };
          setPosts(prev => {
            const updated = prev.map(p => {
              if (p.id === id) {
                const existingComments = (p.comments || []).filter(c => c.content !== text || !c.id.startsWith('c_'));
                return {
                  ...p,
                  comments: [...existingComments, newComment],
                  commentsCount: (p.commentsCount || 0) + 1,
                };
              }
              return p;
            });
            storage.savePosts(updated);
            return updated;
          });
        }
      } catch (err: any) {
        console.warn('Backend add comment failed:', err?.message);
      }
    }
  };

  const handleAddPost = async (post: CommunityPost) => {
    storage.savePost(post);
    setPosts(storage.getPosts());

    if (user.isLoggedIn) {
      try {
        const res = await apiClient.createCommunityPost({
          title: post.title,
          content: post.content,
          category: post.category,
          postType: post.postType,
          videoUrl: post.videoUrl,
          imageUrl: post.imageUrl,
          images: post.images || (post.imageUrl ? [post.imageUrl] : []),
          tags: post.tags,
        });

        const createdPost = res?.data || res;
        if (createdPost && (createdPost._id || createdPost.id)) {
          const realId = (createdPost._id || createdPost.id).toString();
          const allPosts = storage.getPosts();
          const updated = allPosts.map(p => p.id === post.id ? { ...p, id: realId } : p);
          storage.savePosts(updated);
          setPosts(updated);
          await loadCommunityPostsFromBackend();
        }
      } catch (err: any) {
        console.warn('Backend create community post failed, kept local:', err?.message);
      }
    }
  };

  const handleUpdatePost = async (post: CommunityPost) => {
    storage.updatePost(post);
    setPosts(storage.getPosts());

    const isMongoId = /^[0-9a-fA-F]{24}$/.test(post.id);
    if (user.isLoggedIn && isMongoId) {
      try {
        await apiClient.updateCommunityPost(post.id, {
          title: post.title,
          content: post.content,
          category: post.category,
          postType: post.postType,
          videoUrl: post.videoUrl,
          imageUrl: post.imageUrl,
          images: post.images,
          tags: post.tags,
        });
      } catch (err: any) {
        console.warn('Backend update community post failed:', err?.message);
      }
    }
  };

  const handleDeletePost = async (id: string) => {
    storage.deletePost(id);
    setPosts(storage.getPosts());

    const isMongoId = /^[0-9a-fA-F]{24}$/.test(id);
    if (user.isLoggedIn && isMongoId) {
      try {
        await apiClient.deleteCommunityPost(id);
      } catch (err: any) {
        console.warn('Backend delete community post failed:', err?.message);
      }
    }
  };

  const handleResetData = () => {
    if (window.confirm('Bạn có chắc chắn muốn đặt lại dữ liệu demo mặc định không?')) {
      storage.resetAllData();
      setPets(storage.getPets());
      setActivePetId(storage.getActivePetId());
      setHealthRecords(storage.getHealthRecords());
      setReminders(storage.getReminders());
      setLostPets(storage.getLostPets());
      setPosts(storage.getPosts());
      showToast('Đã khôi phục dữ liệu ban đầu', 'info');
    }
  };

  const handleInstallPWA = async () => {
    if (installPrompt) {
      installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setShowPwaBanner(false);
        showToast('Đã cài đặt PetCare PWA thành công!', 'success');
      }
    }
  };

  const activePet = pets.find(p => p.id === activePetId) || (pets.length > 0 ? pets[0] : null);

  return (
    <div className="app-container">
      {/* Toast Stack */}
      <Toast toasts={toasts} onDismiss={handleDismissToast} />

      {/* PWA Install Banner */}
      {showPwaBanner && (
        <div className="pwa-install-banner animate-fade-in">
          <div className="pwa-left">
            <img src="/logo.png" alt="PetCare" className="pwa-icon-mini" />
            <div className="pwa-text">
              <strong>Cài đặt PetCare</strong>
              <span>Dùng mượt mà như app gốc & truy cập cứu hộ offline</span>
            </div>
          </div>
          <div className="pwa-actions">
            <button className="btn-install-pwa" onClick={handleInstallPWA}>
              <Download size={14} />
              <span>Cài đặt</span>
            </button>
            <button className="btn-dismiss-pwa" onClick={() => setShowPwaBanner(false)}>
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Brand Header */}
      <Header
        pets={pets}
        activePet={activePet}
        onSelectPet={handleSelectPet}
        onOpenAddPet={() => {
          setEditingPet(null);
          handleOpenAddPetWithAuth();
        }}
        onEditPet={handleOpenEditPet}
        emergencyPhone={user.emergencyContact || '19008668'}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        canGoBack={activeTab !== 'home'}
        onGoBack={handleGoBack}
        currentTabTitle={TAB_TITLES[activeTab]}
        isLoggedIn={user.isLoggedIn}
        onOpenAuthModal={() => handleOpenAuthModal('login')}
      />

      {/* Active Screen View */}
      <main className="app-main-content">
        {activeTab === 'home' && (
          <HomeView
            activePet={activePet}
            reminders={reminders}
            healthRecords={healthRecords}
            onNavigate={handleNavigate}
            onOpenAddPet={handleOpenAddPetWithAuth}
            onOpenAddWeight={() => setIsAddWeightModalOpen(true)}
            onOpenAddReminder={() => handleNavigate('reminders')}
            onOpenEmergencyWithQuery={(q) => {
              setEmergencyQuery(q);
              handleNavigate('emergency');
            }}
            onOpenAddPhoto={() => setIsAddPhotoModalOpen(true)}
          />
        )}

        {activeTab === 'pets' && (
          <PetsView
            pets={pets}
            activePet={activePet}
            photos={photos}
            weightRecords={weightRecords}
            reminders={reminders}
            onSelectPet={handleSelectPet}
            onOpenAddPet={() => {
              setEditingPet(null);
              handleOpenAddPetWithAuth();
            }}
            onOpenAddWeight={() => setIsAddWeightModalOpen(true)}
            onOpenAddPhoto={() => setIsAddPhotoModalOpen(true)}
            onOpenHealth={() => handleNavigate('health')}
            onUpdatePet={handleUpdatePet}
            onEditPet={handleOpenEditPet}
            onDeletePet={handleDeletePet}
          />
        )}

        {activeTab === 'health' && (
          <HealthView
            activePet={activePet}
            records={healthRecords}
            onAddRecord={handleAddHealthRecord}
            onDeleteRecord={handleDeleteHealthRecord}
          />
        )}

        {activeTab === 'emergency' && (
          <EmergencyView
            initialQuery={emergencyQuery}
            onNavigateToLocations={() => handleNavigate('locations')}
            onShowToast={showToast}
          />
        )}

        {activeTab === 'locations' && (
          <LocationsView onShowToast={showToast} />
        )}

        {activeTab === 'ai' && (
          <AIAssistantView
            activePet={activePet}
            onNavigateToEmergency={(q) => {
              setEmergencyQuery(q || '');
              handleNavigate('emergency');
            }}
          />
        )}

        {activeTab === 'lost_pet' && (
          <LostPetView
            lostPets={lostPets}
            onAddLostPet={handleAddLostPet}
            onDeleteLostPet={handleDeleteLostPet}
            onShowToast={showToast}
          />
        )}

        {activeTab === 'reminders' && (
          <RemindersView
            pets={pets}
            activePet={activePet}
            reminders={reminders}
            onToggleReminder={handleToggleReminder}
            onDeleteReminder={handleDeleteReminder}
            onAddReminder={handleAddReminder}
            onShowToast={showToast}
          />
        )}

        {activeTab === 'knowledge' && (
          <CommunityView
            key="community-knowledge"
            posts={posts}
            initialFormatFilter="article"
            onToggleLike={handleToggleLikePost}
            onAddComment={handleAddComment}
            onAddPost={handleAddPost}
            onUpdatePost={handleUpdatePost}
            onDeletePost={handleDeletePost}
            onShowToast={showToast}
          />
        )}

        {activeTab === 'videos' && (
          <CommunityView
            key="community-videos"
            posts={posts}
            initialFormatFilter="video"
            onToggleLike={handleToggleLikePost}
            onAddComment={handleAddComment}
            onAddPost={handleAddPost}
            onUpdatePost={handleUpdatePost}
            onDeletePost={handleDeletePost}
            onShowToast={showToast}
          />
        )}

        {activeTab === 'community' && (
          <CommunityView
            key="community-all"
            posts={posts}
            initialFormatFilter="all"
            onToggleLike={handleToggleLikePost}
            onAddComment={handleAddComment}
            onAddPost={handleAddPost}
            onUpdatePost={handleUpdatePost}
            onDeletePost={handleDeletePost}
            onShowToast={showToast}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            user={user}
            pets={pets}
            theme={theme}
            onToggleTheme={handleToggleTheme}
            onUpdateUser={(u) => {
              setUser(u);
              storage.saveUser(u);
            }}
            onOpenAddPet={handleOpenAddPetWithAuth}
            onResetData={handleResetData}
            onShowToast={showToast}
            onOpenAuthModal={handleOpenAuthModal}
            onLogout={handleLogout}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={handleNavigate}
        unreadRemindersCount={reminders.filter(r => !r.isCompleted).length}
      />

      {/* Auth Modal (Login & Register) - Xuất hiện đầu tiên khi mở app nếu chưa đăng nhập */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={handleCloseAuthModal}
        onSuccess={handleAuthSuccess}
        onShowToast={showToast}
        initialMode={authModalMode}
        messageHint={authModalHint}
        onContinueAsGuest={handleContinueAsGuest}
      />

      {/* Onboarding Modal - Chỉ mở sau khi đã chọn Guest hoặc hoàn tất Auth và chưa onboard */}
      <OnboardingModal
        isOpen={!isOnboarded && !isAuthModalOpen}
        onComplete={handleCompleteOnboarding}
      />

      {/* Quick Action Modals */}
      <AddPetModal
        isOpen={isAddPetModalOpen}
        onClose={() => {
          setIsAddPetModalOpen(false);
          setEditingPet(null);
        }}
        onAdd={handleAddPet}
        initialPet={editingPet}
        onUpdate={handleUpdatePet}
      />

      <AddPhotoModal
        isOpen={isAddPhotoModalOpen || isAddWeightModalOpen}
        activePet={activePet}
        onClose={() => {
          setIsAddPhotoModalOpen(false);
          setIsAddWeightModalOpen(false);
        }}
        onAddMilestone={handleAddGrowthMilestone}
      />

      <style>{`
        .app-main-content {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .pwa-install-banner {
          background: var(--primary);
          color: #ffffff;
          padding: 10px 14px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          z-index: 90;
        }

        .pwa-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .pwa-icon-mini {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: #ffffff;
          padding: 2px;
        }

        .pwa-text {
          display: flex;
          flex-direction: column;
        }

        .pwa-text strong {
          font-size: 0.82rem;
        }

        .pwa-text span {
          font-size: 0.68rem;
          opacity: 0.9;
        }

        .pwa-actions {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .btn-install-pwa {
          min-height: 28px;
          padding: 0 10px;
          background: #ffffff;
          color: var(--primary);
          border-radius: var(--radius-full);
          font-size: 0.74rem;
          font-weight: 700;
        }

        .btn-dismiss-pwa {
          min-height: 28px;
          width: 28px;
          padding: 0;
          color: #ffffff;
          border-radius: var(--radius-full);
        }
      `}</style>
    </div>
  );
};
