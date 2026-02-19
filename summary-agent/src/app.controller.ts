import { Controller, Get, Post, Body } from '@nestjs/common';

@Controller()
export class AppController {
  @Get('health')
  health() {
    return {
      status: 'ok',
      service: 'summary-agent',
    };
  }

  @Post('summary')
  generateSummary(@Body() certificates: any[]) {
    return {
      profileSummary: 'User has multiple certificates.',
      totalCertificates: certificates.length,
    };
  }
}
