import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AiService } from './ai.service';
import { ParseOrderDto } from './dto/parse-order.dto';
import { SimpleAuthGuard } from './auth.guard';

@Controller('ai')
@UseGuards(SimpleAuthGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('parse-order')
  async parseOrder(@Body() parseOrderDto: ParseOrderDto) {
    return this.aiService.parseOrderText(parseOrderDto.rawText);
  }
}