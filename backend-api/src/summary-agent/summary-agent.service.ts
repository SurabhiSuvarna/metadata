import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class SummaryAgentService {
  async generateSummary(certificates: any[]) {
    const response = await axios.post('http://localhost:3000/summary', certificates);
    return response.data;
  }
}
