import { HttpHandlerFn, HttpInterceptorFn, HttpRequest, ɵHttpInterceptingHandler } from "@angular/common/http"
import { LoadingService, skipLoading } from "../../shared/services/loading-service"
import { inject } from "@angular/core";
import { finalize } from "rxjs";
import { LoadingIndicator } from "../../shared/components/loading-indicator/loading-indicator";

export const loadingInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
    if(req.context.get(skipLoading)){
        return next(req);   
    }
    const loadingService = inject(LoadingService);
    loadingService.loadingOn();
    return next(req).pipe(
        finalize(() => loadingService.loadingOff())
    )
}