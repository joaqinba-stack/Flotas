import { AlertType } from "@prisma/client";
import { systemFindOpenAlert, systemResolveAlert } from "@/lib/data/alerts";
import { buildMovementEndOutcome } from "@/lib/validation/alert-rules";

// Cierra el episodio de movimiento sin jornada cuando la condición desaparece
// (el vehículo se detuvo o se abrió una jornada). Ahora que esa alerta se
// deduplica por episodio, una alerta que no se cierra taparía todos los
// movimientos no autorizados siguientes de la unidad.
//
// Solo cierra alertas emitidas con este esquema (`details.episode`): las
// anteriores se consolidaron aparte y escribirles una duración medida hasta
// hoy daría meses que no son el episodio real.
export async function resolveMovementAlert(vehicleId: string, endedAt: Date) {
  const open = await systemFindOpenAlert(vehicleId, AlertType.UNAUTHORIZED_MOVEMENT, null);
  if (!open) return null;
  const details = open.details as Record<string, unknown> | null;
  if (!details || details.episode !== true) return null;

  const outcome = buildMovementEndOutcome({ message: open.message, startedAt: open.occurredAt, endedAt });
  return systemResolveAlert(open.id, {
    message: outcome.message,
    details: {
      ...details,
      endedAt: endedAt.toISOString(),
      durationMs: outcome.durationMs,
      durationLabel: outcome.durationLabel,
      resolvedBy: "sistema",
    },
  });
}
