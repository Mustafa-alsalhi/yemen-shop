import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-lf-claims',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './claims.html',
  styleUrls: ['./claims.css']
})
export class AdminLFClaims implements OnInit {

  claims = [
    {
      id: 'CLM-8821',
      itemName: 'محفظة جلدية سوداء',
      itemImage: 'https://placehold.co/100x100?text=Wallet',
      ownerName: 'محمد السامعي',
      requesterName: 'علي عبدالرحمن',
      requestDate: '2026-08-28 14:30',
      status: 'قيد المراجعة'
    },
    {
      id: 'CLM-8822',
      itemName: 'مفاتيح سيارة تويوتا',
      itemImage: 'https://placehold.co/100x100?text=Key',
      ownerName: 'عبدالله حزام',
      requesterName: 'سعيد الوافي',
      requestDate: '2026-08-27 09:15',
      status: 'مقبول'
    },
    {
      id: 'CLM-8823',
      itemName: 'هاتف سامسونج نوت',
      itemImage: 'https://placehold.co/100x100?text=Mobile',
      ownerName: 'ياسر العبسي',
      requesterName: 'طارق عزيز',
      requestDate: '2026-08-26 18:45',
      status: 'مرفوض'
    }
  ];

  ngOnInit() {}

  updateStatus(claim: any, newStatus: string) {
    if(confirm(`هل أنت متأكد أنك تريد جعل الطلب: ${newStatus}؟`)) {
      claim.status = newStatus;
    }
  }

}
