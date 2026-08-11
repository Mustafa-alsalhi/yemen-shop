import { Component, OnInit, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../../shared/components/header/header';
import { FooterComponent } from '../../../shared/components/footer/footer';
import { TranslatePipe } from '../../../core/services/translation.service';

interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
  status: 'sent' | 'delivered' | 'read';
}

interface ChatContact {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  lastMessageTime: Date;
  unreadCount: number;
  online: boolean;
  storeName?: string;
}

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HeaderComponent, FooterComponent, TranslatePipe],
  templateUrl: './chat.html',
  styleUrl: './chat.css'
})
export class Chat implements OnInit, AfterViewChecked {
  @ViewChild('scrollMe') private myScrollContainer!: ElementRef;

  currentUserId = 'user-1';
  searchQuery = '';
  newMessage = '';
  
  contacts: ChatContact[] = [
    {
      id: 'store-1',
      name: 'معرض السيارات الذهبي',
      storeName: 'معرض سيارات',
      avatar: 'https://ui-avatars.com/api/?name=C&background=0F766E&color=fff&size=100',
      lastMessage: 'هل السعر قابل للتفاوض؟',
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 5),
      unreadCount: 2,
      online: true
    },
    {
      id: 'store-2',
      name: 'أحمد محمد',
      avatar: 'https://ui-avatars.com/api/?name=A&background=random&color=fff&size=100',
      lastMessage: 'تم شحن الطلب الخاص بك.',
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 2),
      unreadCount: 0,
      online: false
    },
    {
      id: 'store-3',
      name: 'عقارات الأمانة',
      storeName: 'مكتب عقارات',
      avatar: 'https://ui-avatars.com/api/?name=R&background=random&color=fff&size=100',
      lastMessage: 'أهلاً بك، تفضل بزيارة المكتب',
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 24),
      unreadCount: 0,
      online: true
    }
  ];

  chatHistories: { [key: string]: Message[] } = {
    'store-1': [
      { id: '1', senderId: 'store-1', text: 'السلام عليكم ورحمة الله', timestamp: new Date(Date.now() - 1000 * 60 * 10), status: 'read' },
      { id: '2', senderId: this.currentUserId, text: 'وعليكم السلام، حياك الله', timestamp: new Date(Date.now() - 1000 * 60 * 9), status: 'read' },
      { id: '3', senderId: 'store-1', text: 'هل السعر قابل للتفاوض؟', timestamp: new Date(Date.now() - 1000 * 60 * 5), status: 'read' }
    ],
    'store-2': [
      { id: '4', senderId: 'store-2', text: 'تم شحن الطلب الخاص بك.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), status: 'read' }
    ],
    'store-3': [
      { id: '5', senderId: 'store-3', text: 'أهلاً بك، تفضل بزيارة المكتب', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), status: 'read' }
    ]
  };

  get messages(): Message[] {
    return this.selectedContact ? (this.chatHistories[this.selectedContact.id] || []) : [];
  }

  selectedContact: ChatContact | null = null;
  
  ngOnInit() {
    this.selectedContact = this.contacts[0];
    this.scrollToBottom();
  }

  ngAfterViewChecked() {        
    this.scrollToBottom();        
  } 

  scrollToBottom(): void {
    try {
        if(this.myScrollContainer) {
            this.myScrollContainer.nativeElement.scrollTop = this.myScrollContainer.nativeElement.scrollHeight;
        }
    } catch(err) { }                 
  }

  get filteredContacts() {
    if (!this.searchQuery) return this.contacts;
    const q = this.searchQuery.toLowerCase();
    return this.contacts.filter(c => c.name.toLowerCase().includes(q) || c.storeName?.toLowerCase().includes(q));
  }

  selectContact(contact: ChatContact) {
    this.selectedContact = contact;
    contact.unreadCount = 0; // Mark as read
    setTimeout(() => this.scrollToBottom(), 50); // Small delay to let view update
  }

  sendMessage() {
    if (!this.newMessage.trim() || !this.selectedContact) return;
    
    const history = this.chatHistories[this.selectedContact.id] || [];
    
    // Add new message locally
    history.push({
      id: Date.now().toString(),
      senderId: this.currentUserId,
      text: this.newMessage,
      timestamp: new Date(),
      status: 'sent'
    });
    this.chatHistories[this.selectedContact.id] = history;
    
    // Update contact's last message info
    this.selectedContact.lastMessage = this.newMessage;
    this.selectedContact.lastMessageTime = new Date();
    
    this.newMessage = '';
    setTimeout(() => this.scrollToBottom(), 50);
    
    // Demo auto-reply after 2 seconds
    const contactId = this.selectedContact.id;
    setTimeout(() => {
      const hist = this.chatHistories[contactId] || [];
      hist.push({
        id: Date.now().toString(),
        senderId: contactId,
        text: 'شكراً لتواصلك معنا، سيتم الرد عليك في أقرب وقت متاح.',
        timestamp: new Date(),
        status: 'delivered'
      });
      this.chatHistories[contactId] = hist;
      
      // Find and update contact in list
      const contact = this.contacts.find(c => c.id === contactId);
      if (contact) {
        contact.lastMessage = 'شكراً لتواصلك معنا، سيتم الرد عليك في أقرب وقت متاح.';
        contact.lastMessageTime = new Date();
        if (this.selectedContact?.id !== contactId) {
           contact.unreadCount++;
        } else {
           this.scrollToBottom();
        }
      }
    }, 2000);
  }
}
