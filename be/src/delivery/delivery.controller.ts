
import {
  Controller,
  Get,
  Param,
  Patch,
  Body,
} from '@nestjs/common';

import { DeliveryService } from './delivery.service.js';
import { UpdateDeliveryDto } from './dto/update-delivery.dto.js';

@Controller('deliveries')
export class DeliveryController {
  constructor(
    private readonly deliveryService: DeliveryService,
  ) {}

  @Get()
  findAll() {
    return this.deliveryService.findAll();
  }

  @Get(':pesananId')
  findOne(@Param('pesananId') pesananId: string) {
    return this.deliveryService.findOne(pesananId);
  }

  @Patch(':pesananId')
  update(
    @Param('pesananId') pesananId: string,
    @Body() dto: UpdateDeliveryDto,
  ) {
    return this.deliveryService.update(pesananId, dto);
  }
}
