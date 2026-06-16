import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { RequirePermissions } from '../common/decorators/permissions.decorator';
import { PERMISSIONS } from '@neavyinventory/shared';
import type { GenerativeUIResponse } from '@neavyinventory/shared';

@ApiTags('AI - Maravilla')
@ApiBearerAuth()
@Controller('ai')
export class AiController {
  @Post('chat')
  @RequirePermissions(PERMISSIONS.USE_AI)
  @ApiOperation({ summary: 'Chat con Maravilla AI' })
  chat(@Body() body: { message: string }): GenerativeUIResponse {
    return {
      message: `Maravilla AI recibió: "${body.message}". Módulo completo en Fase 4.`,
      components: [
        {
          component: 'kpi-card',
          props: { title: 'Ventas Hoy', value: '$0', trend: 'up', percentage: 0 },
        },
        {
          component: 'stock-alerts',
          props: { alerts: [] },
        },
      ],
    };
  }
}
