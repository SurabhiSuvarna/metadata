import {
  Controller,
  Post,
  Param,
  Body,
  BadRequestException,
  HttpCode,
  HttpStatus,
} from "@nestjs/common";

import { CertificateRegistryWriteService } from "../ethereum/contracts/certificate-registry.write.service";
import {
  IssueCertificateDto,
  CertificateTxResponseDto,
} from "./dto/certificate-write.dto";

@Controller("certificates")
export class CertificateWriteController {
  constructor(
    private readonly writer: CertificateRegistryWriteService,
  ) {}

  /*//////////////////////////////////////////////////////////////
                            ISSUE
  //////////////////////////////////////////////////////////////*/

  @Post()
  @HttpCode(HttpStatus.CREATED)
  issue(
    @Body() dto: IssueCertificateDto,
  ): Promise<CertificateTxResponseDto> {
    return this.writer.issue(dto.commitmentHash);
  }

  /*//////////////////////////////////////////////////////////////
                           ACTIVATE
  //////////////////////////////////////////////////////////////*/

  @Post(":id/activate")
  @HttpCode(HttpStatus.OK)
  activate(
    @Param("id") id: string,
  ): Promise<CertificateTxResponseDto> {
    const certificateId = this.parseCertificateId(id);
    return this.writer.activate(certificateId);
  }

  /*//////////////////////////////////////////////////////////////
                            REVOKE
  //////////////////////////////////////////////////////////////*/

  @Post(":id/revoke")
  @HttpCode(HttpStatus.OK)
  revoke(
    @Param("id") id: string,
  ): Promise<CertificateTxResponseDto> {
    const certificateId = this.parseCertificateId(id);
    return this.writer.revoke(certificateId);
  }

  /*//////////////////////////////////////////////////////////////
                          HELPERS
  //////////////////////////////////////////////////////////////*/

  private parseCertificateId(id: string): bigint {
    try {
      return BigInt(id);
    } catch {
      throw new BadRequestException("Invalid certificate id");
    }
  }
}
